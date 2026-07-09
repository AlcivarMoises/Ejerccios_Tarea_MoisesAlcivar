// Imágenes locales
import img1 from '../assets/images/img1.png';
import img2 from '../assets/images/img2.png';
import img3 from '../assets/images/img3.png';
import img4 from '../assets/images/img4.png';
import img5 from '../assets/images/img5.png';
import img6 from '../assets/images/img6.png';

const bridge = img1;
const backExtension = img2;
const hipOpeners = img3;
const squats = img4;
const lunges = img5;
const plank = img6;

export default [
  {
    "title": "Workout 1",
    "routine": [
      {
        "exercise": "Bridge",
        "img": bridge,
        "reps": 15
      },
      {
        "exercise": "Back Extensions",
        "img": backExtension,
        "reps": 15
      },
      {
        "exercise": "Bridge",
        "img": bridge,
        "reps": 15
      },
      {
        "exercise": "Back Extensions",
        "img": backExtension,
        "reps": 15
      }
    ]
  },
  {
    "title": "Workout 2",
    "routine": [
      {
        "exercise": "Hip Openers",
        "img": hipOpeners,
        "reps": 20
      },
      {
        "exercise": "Squats",
        "img": squats,
        "reps": 20
      },
      {
        "exercise": "Hip Openers",
        "img": hipOpeners,
        "reps": 20
      },
      {
        "exercise": "Squats",
        "img": squats,
        "reps": 20
      }
    ]
  },
  {
    "title": "Workout 3",
    "routine": [
      {
        "exercise": "Lunges",
        "img": lunges,
        "reps": 15
      },
      {
        "exercise": "Plank",
        "img": plank,
        "reps": 30
      },
      {
        "exercise": "Lunges",
        "img": lunges,
        "reps": 15
      },
      {
        "exercise": "Plank",
        "img": plank,
        "reps": 30
      }
    ]
  }
];
