from pydantic import BaseModel
from typing import List
from urllib.parse import urlparse
import re

from app.services.common.text_cleaner import clean_unicode
from app.services.common.keyword_matcher import load_keywords

class UrlFeatures(BaseModel):
    domain: str
    subdomain: str
    top_level_domain: str
    https_enabled: bool
    url_length: int
    domain_length: int
    number_of_dots: int
    number_of_hyphens: int
    number_of_digits: int
    contains_ip_address: bool
    contains_at_symbol: bool
    contains_percent_symbol: bool
    contains_encoded_characters: bool
    query_parameters_count: int
    fragment_exists: bool
    port_exists: bool
    path_depth: int
    short_url_detection: bool
    suspicious_keyword_matches: List[str]

class UrlFeatureExtractor:
    @staticmethod
    def extract(url: str) -> UrlFeatures:
        """
        Extract structural features from URL strings using common cleaner utilities.
        """
        clean_url = clean_unicode(url)
        url_len = len(clean_url)
        
        if not re.match(r'^[a-zA-Z]+://', clean_url):
            url_parsed_str = "http://" + clean_url
        else:
            url_parsed_str = clean_url
            
        parsed = urlparse(url_parsed_str)
        netloc = parsed.netloc or parsed.path.split('/')[0]
        host = netloc.split(':')[0]
        
        dots_count = host.count('.')
        hyphens_count = host.count('-')
        digits_count = sum(1 for c in host if c.isdigit())
        
        ip_pattern = r'^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$'
        is_ip = bool(re.match(ip_pattern, host))
        
        domain_parts = host.split('.')
        subdomain = ""
        tld = ""
        domain = host
        
        if len(domain_parts) > 1 and not is_ip:
            tld = domain_parts[-1]
            if len(domain_parts) > 2:
                subdomain = ".".join(domain_parts[:-2])
                domain = domain_parts[-2] + "." + domain_parts[-1]
        
        is_https = parsed.scheme == 'https' or clean_url.startswith('https://')
        
        path = parsed.path.strip('/')
        path_depth = len([p for p in path.split('/') if p]) if path else 0
        encoded_chars = bool(re.search(r'%[0-9a-fA-F]{2}', clean_url))
        
        query_params = [q for q in parsed.query.split('&') if q]
        query_count = len(query_params)
        
        shorteners = ["bit.ly", "t.co", "tinyurl.com", "goo.gl", "ow.ly", "is.gd", "buff.ly", "rebrand.ly", "t.me"]
        is_short = host.lower() in shorteners
        
        # Load keywords dynamically
        kw_dict = load_keywords()
        all_kws = []
        for cat_kws in kw_dict.values():
            all_kws.extend(cat_kws)
            
        matched_kws = [kw for kw in set(all_kws) if kw in clean_url.lower()]
        
        return UrlFeatures(
            domain=domain,
            subdomain=subdomain,
            top_level_domain=tld,
            https_enabled=is_https,
            url_length=url_len,
            domain_length=len(host),
            number_of_dots=dots_count,
            number_of_hyphens=hyphens_count,
            number_of_digits=digits_count,
            contains_ip_address=is_ip,
            contains_at_symbol='@' in clean_url,
            contains_percent_symbol='%' in clean_url,
            contains_encoded_characters=encoded_chars,
            query_parameters_count=query_count,
            fragment_exists=bool(parsed.fragment),
            port_exists=bool(parsed.port),
            path_depth=path_depth,
            short_url_detection=is_short,
            suspicious_keyword_matches=matched_kws
        )
