export interface SubMenuItem {
  label: string;
  link: string;
}

export interface MenuItem {
  label: string;
  link?: string;
  subMenu?: SubMenuItem[];
}

export const menuData: MenuItem[] = [
  {
    label: "Home",
   link: "/"
  },
  {
    label: "About Us",
    link: "/about"
  },

  {
     label: "Gallery",
     link: "/gallery",
    
  },

        {
    label: "Booking",
    
    link: "/appointment",
    
  },

  {
    label: "Contact",
    link: "/contact",
  }
];
