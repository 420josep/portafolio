export interface NavigationItem {
  readonly label: string;
  readonly to: string;
  readonly description: string;
}

export const NAVIGATION: readonly NavigationItem[] = [
  { label: 'Home', to: '/', description: 'Profile, projects and career' },
  { label: 'Skills', to: '/skills', description: 'Experience calculated per technology' },
];

/** Home page sections reachable from the menu. */
export const HOME_SECTIONS: readonly NavigationItem[] = [
  { label: 'About', to: '/#about', description: 'Background and approach' },
  { label: 'Projects', to: '/#projects', description: 'Selected work' },
  { label: 'Experience', to: '/#experience', description: 'Professional timeline' },
  { label: 'Contact', to: '/#contact', description: 'Available channels' },
];
