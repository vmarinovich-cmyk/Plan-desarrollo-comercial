
import React from 'react';
import { Milestone, TrainingModule, SuccessStory, TimelineEvent } from './types';

export const COLORS = {
  primary: '#2563eb', // Professional Blue
  secondary: '#7c3aed', // Talent Violet
  accent: '#ec4899',
  dark: '#0f172a',
  light: '#f8fafc',
};

export const MILESTONES: Milestone[] = [
  {
    level: 'JUNIOR',
    timeInPosition: 'De 1 a 3 años',
    education: 'Estudiante',
    objectives: '100% Descripción de puesto',
    performance: '3.0+',
  },
  {
    level: 'SEMI SR',
    timeInPosition: 'De 3 a 5 años',
    education: 'Graduado',
    objectives: 'Indiv + Gestión',
    performance: '3.2+',
  },
  {
    level: 'SR',
    timeInPosition: '+ de 5 años',
    education: 'Graduado',
    objectives: 'Indiv + Gestión',
    performance: '3.4+',
  },
  {
    level: 'ESPECIALISTA',
    timeInPosition: 'Sujeto a vacante',
    education: 'Especialización',
    objectives: 'Proyectos + Indiv',
    performance: '3.5+',
  },
  {
    level: 'LÍDER',
    timeInPosition: 'Sujeto a diseño org.',
    education: 'Postgrado',
    objectives: 'Área + Proyectos',
    performance: '3.5+',
  }
];

export const TIMELINE: TimelineEvent[] = [
  { month: 'Agosto', title: 'Evaluación de Desempeño', description: 'Calibraciones y relevamiento de estructura.' },
  { month: 'Septiembre', title: 'Talent Review', description: 'Instancia formal de planificación de promociones.' },
  { month: 'Octubre', title: 'Devolución & Promociones', description: 'Feedback formal y cambios de seniority.' },
  { month: 'Noviembre', title: 'Plan de Acción', description: 'Carga de objetivos en Perfomap.' },
  { month: 'Febrero', title: 'One to One', description: 'Seguimiento intermedio de carrera.' },
  { month: 'Marzo', title: 'Seguimiento & Cambios', description: 'Ajustes de plan y promociones extraordinarias.' },
  { month: 'Julio', title: 'Auto-evaluación', description: 'Entrevista de expectativa para el próximo ciclo.' },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 1,
    name: 'Julieta Martínez',
    currentRole: 'Gerente Comercial Granos',
    startRole: 'Analista Junior',
    years: 6,
    quote: 'Empecé como junior sin saber nada del mercado. Fyo me dio las herramientas y la confianza para liderar hoy un equipo de 10 personas.',
    image: 'https://picsum.photos/id/64/400/400',
  },
  {
    id: 2,
    name: 'Marcos Benítez',
    currentRole: 'Líder de Logística Agro',
    startRole: 'Junior Logística',
    years: 4,
    quote: 'El plan de especialización U-fyo fue clave para entender la cadena de valor completa y saltar de junior a líder en tiempo récord.',
    image: 'https://picsum.photos/id/91/400/400',
  },
  {
    id: 3,
    name: 'Sofía Rossi',
    currentRole: 'Especialista en Insumos',
    startRole: 'Trainee',
    years: 3,
    quote: 'Lo que más valoro es la transparencia del plan de desarrollo. Siempre supe qué necesitaba para llegar al siguiente nivel.',
    image: 'https://picsum.photos/id/103/400/400',
  }
];
