

def test_ensure_no_deploy_writes_vercel_config(tmp_path):
    from paper import publish as pub
    pub.ensure_no_deploy(tmp_path)
    for rel in ("vercel.json", "web/vercel.json"):
        assert '"deploymentEnabled": false' in (tmp_path / rel).read_text()
