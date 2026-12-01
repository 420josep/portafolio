export interface NavigationItem {
  readonly label: string;
  readonly to: string;
  readonly description: string;
}

export const NAVIGATION: readonly NavigationItem[] = [
  { label: 'Inicio', to: '/', description: 'Perfil, proyectos y trayectoria' },
  { label: 'Skills', to: '/skills', description: 'Experiencia calculada por tecnología' },
];

/** Secciones de la página de inicio accesibles desde el menú. */
export const HOME_SECTIONS: readonly NavigationItem[] = [
  { label: 'Sobre mí', to: '/#sobre-mi', description: 'Trayectoria y enfoque' },
  { label: 'Proyectos', to: '/#proyectos', description: 'Trabajo destacado' },
  { label: 'Experiencia', to: '/#experiencia', description: 'Línea de tiempo profesional' },
  { label: 'Contacto', to: '/#contacto', description: 'Canales disponibles' },
];
