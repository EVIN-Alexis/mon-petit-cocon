// Données d'exemple reprises de la maquette.
const e = (id, title, rating, description, date, photo, type) => ({ id, title, rating, description, date, photo, type })

export const demo = {
  profile: {
    pseudo: 'LunaCat',
    tagline: 'Une grande rêveuse, amoureuse de thé, de chats et de belles histoires !',
    description:
      'Passionnée de culture coréenne, de thé et de littérature, je passe mes journées entre un bon livre, une série et ma tasse de thé préférée.',
    photo: 'portrait',
  },
  the: [
    e('t1', 'Sencha', 4, 'Un thé vert doux et rafraîchissant.', '2025-04-12', 'sencha'),
    e('t2', 'Matcha Latte', 4.5, 'Mon préféré ! ♡', '2025-03-03', 'matcha'),
    e('t3', 'Jasmin', 4, 'Délicat et floral.', '2025-02-20', 'jasmin'),
    e('t4', 'Hibiscus', 3.5, 'Acidulé et fruité.', '2025-01-18', 'hibiscus'),
  ],
  lecture: [
    e('l1', 'Le Petit Prince', 4, 'Un classique intemporel qui fait réfléchir.', '2025-05-10', 'prince'),
    e('l2', 'Demon Slayer', 4.5, 'Une histoire captivante et émouvante.', '2025-04-02', 'demon'),
    e('l3', 'Là où chantent les écrevisses', 3.5, 'Une belle histoire poignante.', '2025-02-15', 'ecrevisses'),
    e('l4', 'Kafka sur le rivage', 3.5, 'Un roman étrange et fascinant.', '2025-01-20', 'kafka'),
  ],
  cinema: [
    e('c1', 'Mon voisin Totoro', 5, 'Doux comme un après-midi d’été.', '2025-03-15', null, 'film'),
    e('c2', 'Goblin', 4.5, 'Une série qui fait rire et pleurer.', '2025-02-08', null, 'serie'),
  ],
}
