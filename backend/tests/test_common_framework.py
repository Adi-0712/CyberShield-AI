import unittest
from app.services.common.text_cleaner import clean_unicode, remove_extra_spaces, remove_zero_width_characters
from app.services.common.regex_extractors import extract_urls, extract_emails, extract_usernames, extract_hashtags
from app.services.common.keyword_matcher import load_keywords, match_keywords, match_all_categories
from app.services.common.validators import validate_message, validate_url

class TestCommonFramework(unittest.TestCase):
    def test_text_cleaner(self):
        text_with_spaces = "  Hello   world!  "
        self.assertEqual(remove_extra_spaces(text_with_spaces), "Hello world!")
        
        text_with_zw = "Hello\u200Bworld!"
        self.assertEqual(remove_zero_width_characters(text_with_zw), "Helloworld!")
        
        dirty_text = "  Hello \u200B \n world!  "
        self.assertEqual(clean_unicode(dirty_text), "Hello world!")

    def test_regex_extractors(self):
        sample = "Reach me at support@cybershield.ai or call us. Visit https://cybershield.ai/docs. Find @admin with #shield."
        
        urls = extract_urls(sample)
        self.assertEqual(urls["count"], 1)
        self.assertEqual(urls["urls"][0], "https://cybershield.ai/docs")
        
        emails = extract_emails(sample)
        self.assertEqual(emails["count"], 1)
        self.assertEqual(emails["emails"][0], "support@cybershield.ai")
        self.assertIn("cybershield.ai", emails["domains"])
        
        users = extract_usernames(sample)
        self.assertEqual(users["count"], 1)
        self.assertEqual(users["usernames"][0], "admin")
        
        tags = extract_hashtags(sample)
        self.assertEqual(tags["count"], 1)
        self.assertEqual(tags["hashtags"][0], "shield")

    def test_keyword_matcher(self):
        kws = ["bitcoin", "urgent", "lottery"]
        sample_text = "This is an urgent message about bitcoin rewards."
        
        matches = match_keywords(sample_text, kws)
        self.assertEqual(matches["total_matches"], 2)
        self.assertIn("urgent", matches["matched_keywords"])
        self.assertIn("bitcoin", matches["matched_keywords"])
        self.assertTrue(matches["density"] > 0.0)

    def test_validators(self):
        valid_msg = "Hello security team."
        empty_msg = "   "
        self.assertTrue(validate_message(valid_msg)["is_valid"])
        self.assertFalse(validate_message(empty_msg)["is_valid"])
        
        valid_url = "https://safe-domain.com/path"
        invalid_url = "invalid-url-no-dot"
        self.assertTrue(validate_url(valid_url)["is_valid"])
        self.assertFalse(validate_url(invalid_url)["is_valid"])
