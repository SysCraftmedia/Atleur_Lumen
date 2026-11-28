import butterCroissant from "../assets/img/Butter Croissant.webp";
import houseFilter from '../assets/img/house filter.webp'
import mushroomToast from '../assets/img/Mushroom Toast.webp'
import cappuccino from '../assets/img/Cappuccino.webp'
import chocolateCake from '../assets/img/Chocolate Cake.webp'
import cinnamonBun from '../assets/img/Cinnamon Bun.webp'
import citrusTonic from '../assets/img/citrus tonic.webp'
import coffeeFlight from '../assets/img/coffee flight.webp'
import decafPourOver from '../assets/img/decaf pour over coffe.webp'
import eggsOnToast from '../assets/img/Eggs on Toast.webp'
import espressoBar from '../assets/img/espresso bar.webp'
import espresso from '../assets/img/espresso.webp'
import flatWhite from '../assets/img/flat flite coffee.webp'
import icedCoffee from '../assets/img/iced coffee.webp'
import matchaLatte from "../assets/img/Matcha Latte.webp";
import painAuChocolat from '../assets/img/Pain au Chocolate.webp'
import seasonalPourOver from '../assets/img/season pose over.webp'
import seasonalFruitTart from '../assets/img/Seasonal Fruit Tart.webp'
export const galleryCategories = [
  { id: 'all', label: 'All moments' },
  { id: 'coffee', label: 'Coffee & craft' },
  { id: 'bar', label: 'At the bar' },
  { id: 'bakery', label: 'From the oven' },
  { id: 'kitchen', label: 'From the kitchen' }
]

export const galleryItems = [
  {
    id: 'g-1',
    category: 'coffee',
    title: 'The daily ritual',
    aspect: 'tall',
    description: 'A carefully brewed cup, made to be enjoyed slowly.',
    image: houseFilter
  },
  {
    id: 'g-2',
    category: 'bar',
    title: 'Behind the bar',
    aspect: 'wide',
    description: 'A closer look at the craft behind every cup.',
    image: espressoBar
  },
  {
    id: 'g-3',
    category: 'bakery',
    title: 'Golden mornings',
    aspect: 'square',
    description: 'Buttery, delicate layers fresh from the oven.',
    image: butterCroissant
  },
  {
    id: 'g-4',
    category: 'coffee',
    title: 'A tasting experience',
    aspect: 'square',
    description: 'Discover the different character of every coffee.',
    image: coffeeFlight
  },
  {
    id: 'g-5',
    category: 'bar',
    title: 'Simply espresso',
    aspect: 'tall',
    description: 'Small details make a memorable coffee experience.',
    image: espresso
  },
  {
    id: 'g-6',
    category: 'bar',
    title: 'The perfect balance',
    aspect: 'wide',
    description: 'Smooth milk and rich espresso, brought together.',
    image: flatWhite
  },
  {
    id: 'g-7',
    category: 'bakery',
    title: 'A little sweetness',
    aspect: 'square',
    description: 'A freshly baked treat for your afternoon pause.',
    image: cinnamonBun
  },
  {
    id: 'g-8',
    category: 'coffee',
    title: 'A different perspective',
    aspect: 'wide',
    description: 'A slower, more thoughtful way to enjoy coffee.',
    image: seasonalPourOver
  },
  {
    id: 'g-9',
    category: 'bar',
    title: 'A refreshing pause',
    aspect: 'tall',
    description: 'Bright citrus notes meet a refreshing coffee bar favourite.',
    image: citrusTonic
  },
  {
    id: 'g-10',
    category: 'bakery',
    title: 'A French classic',
    aspect: 'square',
    description: 'Delicate pastry with a rich chocolate centre.',
    image: painAuChocolat
  },
  {
    id: 'g-11',
    category: 'kitchen',
    title: 'Made for the table',
    aspect: 'wide',
    description: 'A thoughtful plate, prepared for a satisfying meal.',
    image: mushroomToast
  },
  {
    id: 'g-12',
    category: 'kitchen',
    title: 'A beautiful start',
    aspect: 'square',
    description: 'A fresh breakfast favourite, served with care.',
    image: eggsOnToast
  },
  {
    id: 'g-13',
    category: 'bakery',
    title: 'Seasonal indulgence',
    aspect: 'square',
    description: 'A little seasonal sweetness to finish on.',
    image: seasonalFruitTart
  },
  {
    id: 'g-14',
    category: 'bar',
    title: 'The familiar favourite',
    aspect: 'wide',
    description: 'A comforting cappuccino, carefully prepared.',
    image: cappuccino
  },
  {
    id: 'g-15',
    category: 'bar',
    title: 'Cool and refreshing',
    aspect: 'square',
    description: 'A chilled coffee moment for warmer days.',
    image: icedCoffee
  },
  {
    id: 'g-16',
    category: 'bar',
    title: 'A little green ritual',
    aspect: 'square',
    description: 'A smooth matcha moment, made with intention.',
    image: matchaLatte
  },
  {
    id: 'g-17',
    category: 'coffee',
    title: 'Thoughtfully decaffeinated',
    aspect: 'wide',
    description: 'All the pleasure of a slow coffee moment.',
    image: decafPourOver
  },
  {
    id: 'g-18',
    category: 'bakery',
    title: 'A chocolate moment',
    aspect: 'square',
    description: 'Rich, indulgent and made for sharing.',
    image: chocolateCake
  }
]
