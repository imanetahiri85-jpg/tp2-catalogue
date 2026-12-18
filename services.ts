export type Service = {
id: string;
nom: string;
lieu: string;
horaires: string;
description: string;
};
export const services: Service[] = [
{ id: 's1', nom: 'Bibliothèque', lieu: 'Bâtiment A',
horaires: '08h30 - 18h00', description: 'Lire et emprunter des livres.' },
{ id: 's2', nom: 'Salle informatique', lieu: 'Bâtiment B',
horaires: '09h00 - 17h00', description: 'Travailler sur un ordinateur.' },
{ id: 's3', nom: 'Espace sportif', lieu: 'Gymnase',
horaires: '14h00 - 19h00', description: 'Pratiquer une activité sportive.' },
];