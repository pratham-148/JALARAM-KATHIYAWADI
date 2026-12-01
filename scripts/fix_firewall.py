import ctypes
import sys
import subprocess
import time

def fix_firewall():
    print("Requesting Windows Administrator permission to open Port 8080 for your phone...")
    cmd = 'advfirewall firewall add rule name="Jalaram Dhaba 8080" dir=in action=allow protocol=TCP localport=8080'
    res = ctypes.windll.shell32.ShellExecuteW(None, "runas", "netsh", cmd, None, 1)
    if res > 32:
        print("[SUCCESS] Admin request sent! Check your Windows taskbar if a 'User Account Control' popup appeared, and click 'Yes'.")
    else:
        print("[NOTICE] User declined UAC or error occurred code:", res)

if __name__ == '__main__':
    fix_firewall()
    
