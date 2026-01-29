# HTTPS via Ubuntu VPS (No ngrok)

Use your Ubuntu VPS to serve the app over HTTPS so eBay OAuth works. You need a **domain** (or subdomain) pointing to your VPS IP.

---

## Option 1: Deploy the app on the VPS (recommended)

Run Next.js on the VPS and put nginx + Let's Encrypt in front.

### 1. Point DNS to your VPS

Create an A record, e.g.:

- **Name:** `ebay-nexus` (or `app`, or `@`)
- **Type:** A  
- **Value:** your VPS public IP  
- **TTL:** 300

So you get e.g. `https://ebay-nexus.yourdomain.com` or `https://yourdomain.com`.

### 2. On the VPS: install Node, clone app, env

```bash
# Node 18+ (NodeSource)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# App
sudo apt-get install -y git
git clone <your-repo-url> /var/www/ebay-nexus
cd /var/www/ebay-nexus
npm ci
```

Create `/var/www/ebay-nexus/.env.local` with your real values:

```env
EBAY_APP_ID=AndelOBr-TestAPI-SBX-8b0115f02-de4ee605
EBAY_CERT_ID=SBX-b0115f0277d8-6894-478f-8lel-e075
EBAY_REDIRECT_URI=https://ebay-nexus.yourdomain.com/api/auth/ebay/callback
EBAY_REFRESH_TOKEN=
NEXT_PUBLIC_APP_URL=https://ebay-nexus.yourdomain.com
```

Use **your actual domain** in place of `ebay-nexus.yourdomain.com`.

### 3. Build and run with PM2

```bash
cd /var/www/ebay-nexus
npm run build
sudo npm install -g pm2
pm2 start npm --name "ebay-nexus" -- start
pm2 save
pm2 startup
```

App runs on `http://localhost:3000` on the VPS.

### 4. Nginx reverse proxy + SSL

```bash
sudo apt-get update
sudo apt-get install -y nginx certbot python3-certbot-nginx
```

Create site config:

```bash
sudo nano /etc/nginx/sites-available/ebay-nexus
```

Paste (replace `ebay-nexus.yourdomain.com` with your domain):

```nginx
server {
    listen 80;
    server_name ebay-nexus.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and get certificate:

```bash
sudo ln -s /etc/nginx/sites-available/ebay-nexus /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d ebay-nexus.yourdomain.com
```

Certbot will add HTTPS and redirect HTTP → HTTPS.

### 5. eBay Developer Portal

- **Your auth accepted URL:** `https://ebay-nexus.yourdomain.com/api/auth/ebay/callback`
- **Your privacy policy URL:** e.g. `https://ebay-nexus.yourdomain.com` or a real privacy URL

Save. Then do “Connect to eBay” in the app, complete OAuth, and put the refresh token in `.env.local` on the VPS. Restart:

```bash
pm2 restart ebay-nexus
```

---

## Option 2: Run app locally, tunnel to VPS

Keep developing on your machine; expose it through the VPS via SSH reverse tunnel + nginx + SSL.

### 1. DNS

Same as Option 1: A record for e.g. `ebay-nexus.yourdomain.com` → VPS IP.

### 2. SSH reverse tunnel (from your dev machine)

```bash
ssh -R 3000:localhost:3000 user@your-vps-ip -N
```

Keep this running. Now `localhost:3000` on the VPS forwards to your machine’s `localhost:3000`.

Run the app locally:

```bash
npm run dev
```

### 3. Nginx + SSL on VPS

On the VPS, install nginx + certbot (same as Option 1). Use this config (replace domain):

```nginx
server {
    listen 80;
    server_name ebay-nexus.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site, reload nginx, run certbot:

```bash
sudo ln -s /etc/nginx/sites-available/ebay-nexus /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d ebay-nexus.yourdomain.com
```

### 4. Local `.env.local`

```env
EBAY_APP_ID=...
EBAY_CERT_ID=...
EBAY_REDIRECT_URI=https://ebay-nexus.yourdomain.com/api/auth/ebay/callback
EBAY_REFRESH_TOKEN=
NEXT_PUBLIC_APP_URL=https://ebay-nexus.yourdomain.com
```

### 5. eBay Developer Portal

Set **Your auth accepted URL** to:

`https://ebay-nexus.yourdomain.com/api/auth/ebay/callback`

### 6. Flow

1. Start Next.js locally: `npm run dev`
2. Start tunnel: `ssh -R 3000:localhost:3000 user@your-vps-ip -N`
3. Use `https://ebay-nexus.yourdomain.com` for OAuth and the app.

---

## Checklist

| Step | Option 1 (deploy on VPS) | Option 2 (tunnel) |
|------|--------------------------|-------------------|
| Domain A → VPS | ✅ | ✅ |
| App running | On VPS (PM2) | Local (`npm run dev`) |
| Tunnel | No | `ssh -R 3000:localhost:3000 ...` |
| Nginx + certbot | On VPS | On VPS |
| `EBAY_REDIRECT_URI` | `https://<domain>/api/auth/ebay/callback` | Same |
| eBay “auth accepted URL” | Same as above | Same |

---

## Firewall

Ensure the VPS allows HTTP/HTTPS:

```bash
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 22
sudo ufw enable
```

---

## Troubleshooting

- **502 Bad Gateway:** App not listening on 3000 (Option 1: check PM2; Option 2: check tunnel and local dev server).
- **SSL errors:** Run `sudo certbot --nginx -d your-domain` again.
- **OAuth “redirect_uri” error:** Redirect URL in eBay must match `EBAY_REDIRECT_URI` exactly (including `https://`, no trailing slash).
