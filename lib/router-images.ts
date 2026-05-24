// Filename: lib/router-images.ts
// Version: v1.0.0

export function getRouterImage(routerId: string, brand: string, model: string): string {
  // Map of router IDs to specific images
  const routerImageMap: Record<string, string> = {
    // TP-Link
    'tp-link-archer-be900': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'tp-link-archer-be800': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'tp-link-archer-be23000': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'tp-link-archer-be550': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'tp-link-archer-be3600': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'tp-link-archer-ax9000': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'tp-link-archer-ax7800': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    
    // ASUS
    'asus-rt-be96u': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    'asus-rt-be88u': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    'asus-rt-be68u': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    'asus-rt-be36u': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    'asus-rt-ax86u-pro': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    
    // Netgear
    'netgear-nighthawk-rs700s': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    'netgear-nighthawk-rs700': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    'netgear-nighthawk-rs500': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    'netgear-nighthawk-rax-e3000': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    
    // Xiaomi
    'xiaomi-be3600': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'xiaomi-be6500-pro': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'xiaomi-be7000': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'xiaomi-ax9000': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'xiaomi-ax6000': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'xiaomi-ax5400': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    
    // Huawei
    'huawei-be3-pro': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'huawei-be7-pro': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'huawei-ax6': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'huawei-ax3-pro': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    
    // Linksys
    'linksys-velop-pro-7': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    
    // Redmi
    'redmi-ax5400': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'redmi-ax6000': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'redmi-ax3000': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
  };

  // Return specific router image if available
  if (routerImageMap[routerId]) {
    return routerImageMap[routerId];
  }

  // Fallback to brand-specific images
  const brandImageMap: Record<string, string> = {
    'TP-Link': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'ASUS': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    'Netgear': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    'Xiaomi': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'Huawei': 'https://images.unsplash.com/photo-1587202372728-e019847452e5?w=800&h=600&fit=crop',
    'Redmi': 'https://images.unsplash.com/photo-1612815304427-786655760c66?w=800&h=600&fit=crop',
    'Linksys': 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
  };

  if (brandImageMap[brand]) {
    return brandImageMap[brand];
  }

  // Default placeholder
  return '/images/placeholder-router.svg';
}

export function getRouterPlaceholder(routerId: string, brand: string, model: string): string {
  // Create a consistent placeholder based on brand/model
  return `/images/placeholder-router.svg`;
}
