# Filename: download_router_images.py
# Version: v1.0.0
# Description: Download router product images from official websites

import os
import requests
from pathlib import Path

# Target directory
TARGET_DIR = Path(r"e:\Github\RouterSpec\public\routers")

# Router images mapping - using reliable CDN URLs
ROUTER_IMAGES = {
    "asus-rt-ax86u-pro.jpg": [
        "https://dlcdnimg.asus.com/websites/global/products/RT-AX86U%20Pro/img/RT-AX86U-Pro.png",
    ],
    "tp-link-archer-be800.jpg": [
        "https://static.tp-link.com/upload/product/2023/202301/20230130/Archer%20BE800.jpg",
    ],
    "netgear-rax120.jpg": [
        "https://www.downloads.netgear.com/files/GDC/RAX120/RAX120_01.png",
    ],
    "xiaomi-ax9000.jpg": [
        "https://cdn.cnbj1.fds.api.mi-img.com/mi-com-product/fly-mic/xiaomi-router-ax9000/overview/m/section1-1.png",
    ],
    "ubiquiti-udm-pro.jpg": [
        "https://cdn.ui.com/photos/udm-pro-front.png",
    ],
    "mikrotik-rb5009.jpg": [
        "https://i.mt.lv/cdn/product_files/rb5009ug-s-in_main.png",
    ],
}

def download_image(filename: str, urls: list) -> bool:
    """
    Download image from URLs with retry logic.
    
    Args:
        filename: Target filename
        urls: List of URLs to try
        
    Returns:
        True if download successful, False otherwise
    """
    target_path = TARGET_DIR / filename
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
    }
    
    for url in urls:
        try:
            print(f"Attempting to download from: {url}")
            response = requests.get(url, headers=headers, timeout=30)
            response.raise_for_status()
            
            if response.content:
                with open(target_path, "wb") as f:
                    f.write(response.content)
                print(f"Successfully downloaded: {filename}")
                return True
        except Exception as e:
            print(f"Failed to download from {url}: {e}")
    
    print(f"Failed to download: {filename} from all sources")
    return False

def main():
    """Main function to download all router images."""
    # Ensure directory exists
    TARGET_DIR.mkdir(parents=True, exist_ok=True)
    
    print("Starting router image download...")
    print(f"Target directory: {TARGET_DIR}")
    print()
    
    results = {}
    for filename, urls in ROUTER_IMAGES.items():
        results[filename] = download_image(filename, urls)
    
    print()
    print("Download Summary:")
    for filename, success in results.items():
        status = "SUCCESS" if success else "FAILED"
        print(f"  {filename}: {status}")
    
    # List downloaded files
    print()
    print("Files in target directory:")
    for file in TARGET_DIR.iterdir():
        size_kb = file.stat().st_size / 1024
        print(f"  {file.name} - {size_kb:.2f} KB")

if __name__ == "__main__":
    main()
