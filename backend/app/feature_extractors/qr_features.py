from pydantic import BaseModel
from urllib.parse import urlparse
import re

from app.services.common.text_cleaner import clean_unicode

class QrFeatures(BaseModel):
    qr_type: str
    website: bool
    upi: bool
    phone: bool
    email: bool
    sms: bool
    wifi: bool
    geo: bool
    contact: bool
    unknown: bool
    upi_id: str
    website_domain: str
    phone_number: str
    email_address: str
    wifi_ssid: str
    geo_coordinates: str
    data_length: int

class QrFeatureExtractor:
    @staticmethod
    def extract(qr_data: str) -> QrFeatures:
        """
        Scan QR decoded string payloads using common text cleaners.
        """
        clean_data = clean_unicode(qr_data)
        qr_lower = clean_data.lower()
        
        is_upi = qr_lower.startswith("upi://")
        is_wifi = qr_lower.startswith("wifi:")
        is_web = qr_lower.startswith("http://") or qr_lower.startswith("https://")
        is_email = qr_lower.startswith("mailto:")
        is_phone = qr_lower.startswith("tel:")
        is_sms = qr_lower.startswith("sms:")
        is_geo = qr_lower.startswith("geo:")
        is_contact = "vcard" in qr_lower or qr_lower.startswith("mecard:")
        
        is_unknown = not any([is_upi, is_wifi, is_web, is_email, is_phone, is_sms, is_geo, is_contact])
        
        upi_id = ""
        website_domain = ""
        phone_number = ""
        email_address = ""
        wifi_ssid = ""
        geo_coordinates = ""
        
        if is_upi:
            match = re.search(r'[?&]pa=([^&]+)', clean_data)
            if match:
                upi_id = match.group(1)
        elif is_web:
            parsed = urlparse(clean_data)
            website_domain = parsed.netloc or parsed.path.split('/')[0]
        elif is_email:
            email_address = clean_data[7:].split('?')[0]
        elif is_phone:
            phone_number = clean_data[4:]
        elif is_sms:
            sms_match = re.match(r'^sms:([^?]+)', clean_data, re.IGNORECASE)
            phone_number = sms_match.group(1) if sms_match else ""
        elif is_wifi:
            match = re.search(r'[S|s]:([^;]+)', clean_data)
            if match:
                wifi_ssid = match.group(1)
        elif is_geo:
            geo_coordinates = clean_data[4:]
            
        qr_type = "Unknown"
        if is_upi: qr_type = "UPI"
        elif is_wifi: qr_type = "WiFi"
        elif is_web: qr_type = "Website"
        elif is_email: qr_type = "Email"
        elif is_phone: qr_type = "Phone"
        elif is_sms: qr_type = "SMS"
        elif is_geo: qr_type = "Geo"
        elif is_contact: qr_type = "Contact"
        
        return QrFeatures(
            qr_type=qr_type,
            website=is_web,
            upi=is_upi,
            phone=is_phone or is_sms,
            email=is_email,
            sms=is_sms,
            wifi=is_wifi,
            geo=is_geo,
            contact=is_contact,
            unknown=is_unknown,
            upi_id=upi_id,
            website_domain=website_domain,
            phone_number=phone_number,
            email_address=email_address,
            wifi_ssid=wifi_ssid,
            geo_coordinates=geo_coordinates,
            data_length=len(clean_data)
        )
