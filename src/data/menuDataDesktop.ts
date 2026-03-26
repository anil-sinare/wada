export interface MegaHomeItem {
  title: string;
  link: string;
  image: string;
}

export interface SubMenuItem {
  label: string;
  link: string;
}

export interface DesktopMenuItem {
  label: string;
  type: "mega" | "submenu" | "link";
  link?: string;
  megaItems?: MegaHomeItem[];
  subMenu?: SubMenuItem[];
}

export const desktopMenuData: DesktopMenuItem[] = [
  // {
  //   label: "Home",
  //   type: "mega",
  //   megaItems: [
  //     {
  //       title: "Home One",
  //       link: "/",
  //       image: "/assets/images/thumbs/home-img1.png",
  //     },
      
     
  //   ],
  // },




  
    {
    label: "Home",
    type: "link",
    link: "/",
    
  },
 

  
      {
    label: "About Us",
    type: "link",
    link: "/about"
    
  },
      {
    label: "Gallery",
    type: "link",
    link: "/gallery",
    
  },

        {
    label: "Booking",
    type: "link",
    link: "/appointment",
    
  },
 
  {
    label: "Contact",
    type: "link",
    link: "/contact",
  },
];
