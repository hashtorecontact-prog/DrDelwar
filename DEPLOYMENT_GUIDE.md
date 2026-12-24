# cPanel Deployment & Administration Guide
**Official Website: Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain**

---

## 1. Quick cPanel Deployment (Static Production Build)

The project compiles to a pure, high-performance static website that requires **no Node.js server on your cPanel**. Any standard Apache or LiteSpeed cPanel shared hosting will run it seamlessly.

### Step 1: Generate the Production Build
If you made any custom edits, run:
```bash
npm install
npm run build
```
This generates the complete deployable website inside the `/dist` directory.

### Step 2: Upload to cPanel
1. Open your **cPanel Dashboard** and navigate to **File Manager**.
2. Go to your web root directory (usually `public_html` or a subdomain folder like `public_html/subdomain`).
3. If there are default files (such as placeholder `index.html`), remove or back them up.
4. Compress the contents of the `/dist` folder into a `.zip` file on your computer.
5. In cPanel File Manager, click **Upload** and upload the zip file.
6. Right-click the uploaded zip file and select **Extract**.
7. Ensure that the files (`index.html`, `.htaccess`, `robots.txt`, `sitemap.xml`, and the `assets/` directory) are directly inside `public_html`, not nested inside a subfolder.

---

## 2. Apache `.htaccess` Verification (SPA Direct Routing)

The `.htaccess` file is already included in `/public` and automatically copied to `/dist`.

It includes:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Don't rewrite files or directories that exist
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # Rewrite all other URLs to index.html for React Router SPA
  RewriteRule ^ index.html [L]
</IfModule>

# Browser Caching for Performance
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
  ExpiresByType application/pdf "access plus 1 month"
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json
</IfModule>
```

> **Note on Hidden Files in cPanel:**  
> In cPanel File Manager, click **Settings** (top-right corner) and ensure **"Show Hidden Files (dotfiles)"** is checked so you can view and edit `.htaccess`.

---

## 3. Easy Centralized Content Updates

You do not need to hunt through dozens of components to modify numbers or times. All data is centrally structured in `/src/data/`:

| File | Purpose |
| :--- | :--- |
| `src/data/doctor.ts` | Doctor's name, qualifications, bio, contact details, **Chamber visiting hours & phone numbers**, testimonials. |
| `src/data/services.ts` | Detailed clinical descriptions, surgical focus, and patient benefits for the 6 core medical services. |
| `src/data/experience.ts` | Chronological career history (CMH, JMH, United Nations missions, Chief Consultant ICU). |
| `src/data/blog.ts` | All 6 medical educational blog articles, excerpts, reading times, categories, and content sections. |

To update a chamber phone number or visiting time, simply open `src/data/doctor.ts` and modify the `chambers` array.

---

## 4. Appointment & Form Backend Options

The website currently provides two reliable appointment workflows:
1. **Interactive Modal & Form Validation**: Captures chamber, name, phone, date, symptoms, and displays confirmation.
2. **Instant WhatsApp Integration**: Generates a pre-formatted appointment request that opens directly in WhatsApp with the clinic line `+880 1718-146276`.

### Optional: Connecting a cPanel PHP Mail Script
If you want form submissions to also send an automated email to `contact@drmhmdelwar.com` via your cPanel mail server, you can create a simple `send_appointment.php` in `public_html/api/send_appointment.php`:

```php
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || empty($data['name']) || empty($data['phone'])) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Name and phone are required."]);
    exit;
}

$to = "contact@drmhmdelwar.com";
$subject = "New Patient Appointment Request: " . $data['name'];
$message = "New appointment request received from the website:\n\n"
         . "Patient Name: " . $data['name'] . "\n"
         . "Phone: " . $data['phone'] . "\n"
         . "Chamber: " . ($data['chamber'] ?? 'Not specified') . "\n"
         . "Service: " . ($data['service'] ?? 'General Consultation') . "\n"
         . "Preferred Date: " . ($data['date'] ?? 'Flexible') . "\n"
         . "Notes: " . ($data['notes'] ?? 'None') . "\n";

$headers = "From: webmaster@drmhmdelwar.com\r\n"
         . "Reply-To: " . ($data['email'] ?? 'contact@drmhmdelwar.com') . "\r\n"
         . "X-Mailer: PHP/" . phpversion();

if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["status" => "success"]);
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Mail server error"]);
}
?>
```
