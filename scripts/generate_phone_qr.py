import os
import sys
import socket
import qrcode

DEFAULT_GLOBAL_URL = "https://jalaram-kathiyawadi-dhaba.surge.sh"

def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return '127.0.0.1'

def make_qr_image(url, out_path, box_size=12, border=4):
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=box_size,
        border=border,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color="black", back_color="white")
    img.save(out_path)
    print(f" Saved QR -> {out_path} ({url})")

def generate_qr(global_url=None):
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    images_dir = os.path.join(base_dir, 'images')
    os.makedirs(images_dir, exist_ok=True)

    if not global_url:
        global_url = os.environ.get('JKD_GLOBAL_URL', DEFAULT_GLOBAL_URL).rstrip('/')

    local_ip = get_local_ip()
    port = 8080
    wifi_url = f"http://{local_ip}:{port}/"

    print("=" * 65)
    print(" GENERATING GLOBAL & LOCAL QR CODES FOR JALARAM DHABA")
    print("=" * 65)

    # 1. Global 24/7 QR Code (Works on ANY phone anywhere on 4G/5G/Wi-Fi)
    tunnel_qr_path = os.path.join(images_dir, 'phone_access_tunnel_qr.png')
    primary_qr_path = os.path.join(images_dir, 'phone_access_qr.png')
    make_qr_image(global_url, tunnel_qr_path, box_size=12, border=4)
    make_qr_image(global_url, primary_qr_path, box_size=12, border=4)

    # 2. Local Wi-Fi Router QR Code (Requires same Wi-Fi)
    wifi_qr_path = os.path.join(images_dir, 'phone_access_wifi_qr.png')
    make_qr_image(wifi_url, wifi_qr_path, box_size=12, border=4)

    # 3. UPI Payment QR Code
    upi_path = os.path.join(images_dir, 'upi_payment_qr.png')
    upi_data = "upi://pay?pa=jalaramdhaba@icici&pn=Jalaram%20Kathiyawadi%20Dhaba&cu=INR&tn=Order%20Payment"
    make_qr_image(upi_data, upi_path, box_size=10, border=4)

    print("=" * 65)
    print(f" [SUCCESS] Global 24/7 QR Code URL: {global_url}")
    print(f" [SUCCESS] Local Wi-Fi QR Code URL: {wifi_url}")
    print("=" * 65)

if __name__ == '__main__':
    custom_url = sys.argv[1] if len(sys.argv) > 1 else None
    generate_qr(custom_url)

