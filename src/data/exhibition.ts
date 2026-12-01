import glitchPoster from './posters/cosmic-gaming-glitch.jpg';
import gridPoster from './posters/cosmic-gaming-grid.jpg';

/**
 * Content for the Cosmic Gaming pop-up exhibition page (#/exhibition).
 *
 * Posters: drop the image into src/data/posters/, import it at the top of this
 * file, and add it to `posters` (or set `poster` on a work). A work without a
 * poster is listed as text only.
 */

export interface ExhibitionWork {
  id: string;
  title: string;
  artist: string;
  /** Medium, e.g. "Videogame" or "Boardgame". */
  medium: string;
  description: string;
  /** Imported poster image. */
  poster?: string;
}

export interface Exhibition {
  title: string;
  subtitle: string;
  /** Paragraphs of the show description. */
  description: string[];
  date: string;
  time: string;
  /** Venue name, then address lines. */
  location: string[];
  curators: string;
  support: string;
  /** Imported exhibition posters, shown side by side. */
  posters: string[];
  works: ExhibitionWork[];
}

export const exhibition: Exhibition = {
  title: 'Cosmic Gaming',
  subtitle: 'Playing with Cosmic Cycles from the Ancient World to Now',
  description: [
    'Is it possible to reorient oneself to planetary thinking through games? Inspired by liubo, an ancient Chinese board game popular during the Han Dynasty (202 BCE–220 CE), we bring together projects to envision games as a planetary medium through which we playfully embody cosmic processes.',
    'Scholars have found that liubo was closely associated with divination, including predicting fortunes in everyday life, invoking the power of immortality, wishing for longevity, and bestowing auspiciousness. Playing games like liubo is more than a form of leisure or entertainment; it offers a generative way of engaging with everyday life by connecting games, life, and the cosmos through gameplay.',
    'This idea of cosmic entanglement in liubo resonates with Kara Stone’s Ritual of the Moon, which explores loneliness and healing in a lunar cycle, and Wendi Yan’s The Inner Carbon Classic, which invites players to connect the human body with the Earth’s carbon cycles through the Daoist “Chart of Inner Landscape.” Both video games engage with alternative cosmic cycles through gameplay, extending one’s experience with cosmic ritual beyond individual acts of play.',
    'This pop-up exhibition builds on the ongoing Games and Global Asia lecture series, which seeks to foreground Asian traditions of play and games, not as a geographical space, but as a nexus of communities, traditions, religions, cultures, and technologies. Inspired by the use of liubo as a game, divinatory instrument, and cosmic map, we have used this object as a conceptual thread, weaving together different curated works that invite us to inhabit planetary and cosmic spaces playfully. By thinking playfully and playing thoughtfully, these games can help us collectively reimagine what it means to live in the present.',
  ],
  date: 'December 9th, 2026',
  time: '5:30 pm – 9:00 pm',
  location: [
    'Centre for Culture and Technology, University of Toronto',
    '39A Queens Park Crescent E',
    'Toronto, ON',
  ],
  curators: 'Haoran Chang & Samuel Pizelo',
  support:
    'As part of the Games and Global Asia lecture series, this event is supported by the ICCIT SimLab at the University of Toronto, Mississauga, the York Centre for Asian Research (YCAR), the Centre for Culture and Technology (CCT), and the UTM Department of English and Drama.',
  posters: [glitchPoster, gridPoster],
  works: [
    {
      id: 'ritual-of-the-moon',
      title: 'Ritual of the Moon',
      artist: 'Kara Stone',
      medium: 'Videogame',
      description:
        'Ritual of the Moon is a 28 day long multi-narrative game exploring loneliness, power, and healing. Once discovering her powers, The Earth’s Council exiles the witch to the moon to live out the rest of her life looking at the earth - and the woman she loves - that she can never go back to.',
    },
    {
      id: 'inner-carbon-classic',
      title: 'The Inner Carbon Classic (ICC)',
      artist: 'Wendi Yan',
      medium: 'Videogame',
      description:
        'The Inner Carbon Classic (ICC) is a 3D game about aligning human breath with the planetary circulation of carbon. Infusing modern climate biotechnology concepts with Daoist ecological philosophy, the game takes a speculative approach to reimagine Daoist inner alchemy as a somatic exercise for Earth. Inspired by the visualization diagram, “Chart of Inner Landscape,” ICC sets the players in an alternative science fiction universe, in which the player becomes a ball of Daoist breath, on a mission to restore Earth’s circulation of carbon — the carbon cycles.',
    },
    {
      id: 'liubo-re-enactment',
      title: 'Liubo Re-enactment',
      // Credits as printed on the poster.
      artist: 'Haoran Chang, Samuel Pizelo & Ivan Pokusaev',
      medium: 'Boardgame',
      description:
        'This is a re-enactment of the ancient game of Liubo, traditionally played by two people. The objective is to capture or defend one’s opponent’s main tokens. The game board, featuring a TLV pattern, represents a cosmic chart. It was also used in divination practices.',
    },
  ],
};
