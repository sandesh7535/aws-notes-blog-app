# ☁️ AWS EC2 Docker Deployment Guide — CloudBlog

Deploying CloudBlog to a production environment on Amazon Web Services is extremely streamlined thanks to Docker. This guide handles the entire stack using `docker-compose.prod.yml`, ensuring everything runs safely behind an Nginx proxy on standard web ports.

---

## 🚀 1. Launch & Configure Your EC2 Instance

1. Navigate to the **EC2 Dashboard** -> **Launch Instance**.
2. Name it `cloudblog-production`.
3. Choose **Ubuntu Server 22.04 LTS**.
4. Select an instance type (e.g., `t2.micro` or larger depending on traffic).
5. Ensure you attach a **Key pair** to login securely.
6. Under **Network Settings**:
   * ✅ **Allow HTTP traffic from the internet** (Port 80)
   * ✅ **Allow HTTPS traffic from the internet** (Port 443)
7. Click **Launch instance**.

---

## 🛠️ 2. Connect via SSH and Install Docker

Open your local terminal and connect to your fresh instance:
```bash
# Secure your downloaded key file first
chmod 400 your-key.pem

# SSH into the server using the Public IPv4 Address
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

Once inside your EC2 instance, run this snippet to magically securely install the complete Docker engine:
```bash
# Download the official setup script and run it
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Verify it was installed correctly
sudo docker version
```

Make sure Docker starts on boot and grant your default user permission to manage it:
```bash
sudo systemctl enable docker.service
sudo usermod -aG docker ubuntu

# LOG OUT and LOG BACK IN to let the permission take effect
exit
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

---

## 📦 3. Clone Your Application

Inside your EC2 instance, bring the codebase in from GitHub:
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME aws-blog-app
cd aws-blog-app
```

---

## 🔑 4. Environment Variables

While `docker-compose.prod.yml` defines the structure, you still need to ensure your secrets are safe. 

If you are using **AWS S3** for images (highly recommended for production rather than filling up your EC2 disk drive with image uploads), create your backend `.env` file just like local development:
```bash
nano backend/.env
```
And fill it strictly:
```env
# AWS Keys for S3 image storage
AWS_ACCESS_KEY_ID=your_iam_access_key
AWS_SECRET_ACCESS_KEY=your_iam_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=your_bucket_name
```
*(If you do not provide these S3 variables, Docker will gracefully save uploads into `/backend/uploads` inside a shared volume.)*

---

## 🔥 5. Launch the Production Stack

Simply run a single command referencing the production schema. Docker will download MySQL, build Node, compile your static React App, spin up an Nginx reverse-proxy, and wire them all together instantly:

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

### 🎯 Verification
Once the command completes (it may take 1-3 minutes to download and statically build React), type your EC2 Instance's **Public IP Address** straight into your browser:
**`http://YOUR_EC2_PUBLIC_IP`**

You should instantly see the incredibly fast Nginx-served React app. 

### 🔧 Useful Docker Commands
- **View all logs**: `docker compose -f docker-compose.prod.yml logs -f`
- **Reboot the whole stack**: `docker compose -f docker-compose.prod.yml restart`
- **Tear down the app safely**: `docker compose -f docker-compose.prod.yml down`
