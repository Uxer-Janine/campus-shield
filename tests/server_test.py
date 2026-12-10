import unittest,sys,threading,urllib.request,urllib.error,importlib.util
from pathlib import Path
root=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('server',root/'tools/dev_server.py'); module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
class StaticBoundary(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.server=module.ThreadingHTTPServer(('127.0.0.1',0),module.CampusShieldHandler);cls.origin='http://127.0.0.1:'+str(cls.server.server_port);threading.Thread(target=cls.server.serve_forever,daemon=True).start()
 @classmethod
 def tearDownClass(cls):cls.server.shutdown();cls.server.server_close()
 def request(self,path,method='GET',data=None):
  try:return urllib.request.urlopen(urllib.request.Request(self.origin+path,method=method,data=data))
  except urllib.error.HTTPError as e:return e
 def test_public_routes_and_headers(self):
  for page in module.PAGES:
   with self.subTest(page=page):
    r=self.request('/'+page);self.assertEqual(r.status,200);self.assertIn("connect-src 'none'",r.headers['Content-Security-Policy']);self.assertIn("form-action 'none'",r.headers['Content-Security-Policy']);self.assertEqual(r.headers['Cache-Control'],'no-store')
 def test_no_submission_endpoint(self):
  for path in ['/simulate-report','/report.html','/api/reports']:
   r=self.request(path,'POST',b'fictional=canary');self.assertEqual(r.status,405)
 def test_private_paths_and_encoded_traversal(self):
  for path in ['/.git/config','/docs/THREAT_MODEL.md','/onion/server.py','/tools/dev_server.py','/%2e%2e/README.md','/assets/css/.ipynb_checkpoints/styles-checkpoint.css','/assets/','/README.md']:
   for method in ['GET','HEAD']:
    with self.subTest(path=path,method=method):self.assertEqual(self.request(path,method).status,404)
 def test_assets_and_nojs_safety(self):
  self.assertEqual(self.request('/assets/js/ui.mjs').status,200)
  self.assertEqual(self.request('/assets/fonts/inter-latin.woff2').status,200)
  text=self.request('/report.html').read().decode();self.assertIn('<noscript>',text);self.assertNotIn('<form',text)
if __name__=='__main__':unittest.main()
