export interface ServiceItem {
  id: string;
  titleKey: string;
  descKey: string;
  icon: string; // name key resolved in component
}

export const SERVICES: ServiceItem[] = [
  { id: 'web',      titleKey: 's1.title', descKey: 's1.desc', icon: 'web'      },
  { id: 'webapp',   titleKey: 's2.title', descKey: 's2.desc', icon: 'webapp'   },
  { id: 'android',  titleKey: 's3.title', descKey: 's3.desc', icon: 'android'  },
  { id: 'seo',      titleKey: 's4.title', descKey: 's4.desc', icon: 'seo'      },
  { id: 'social',   titleKey: 's5.title', descKey: 's5.desc', icon: 'social'   },
  { id: 'stream',   titleKey: 's6.title', descKey: 's6.desc', icon: 'stream'   },
  { id: 'it',       titleKey: 's7.title', descKey: 's7.desc', icon: 'it'       },
  { id: 'hosting',  titleKey: 's8.title', descKey: 's8.desc', icon: 'hosting'  },
];
