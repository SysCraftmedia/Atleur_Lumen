
import butterCroissant from "../assets/img/Butter Croissant.webp";
import matchaLatte from "../assets/img/Matcha Latte.webp";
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
import painAuChocolat from '../assets/img/Pain au Chocolate.webp'
import seasonalPourOver from '../assets/img/season pose over.webp'
import seasonalFruitTart from '../assets/img/Seasonal Fruit Tart.webp'

export const menuCategories = [
  { id: 'all', label: 'Everything' },
  { id: 'single-origin', label: 'Filter coffee' },
  { id: 'espresso-craft', label: 'Espresso bar' },
  { id: 'botanicals-cold', label: 'Cold drinks & tea' },
  { id: 'viennoiserie', label: 'Pastries' },
  { id: 'desserts-tarts', label: 'Something sweet' },
  { id: 'kitchen-brunch', label: 'From the kitchen' }
]

export const menuItems = [
  {
    id: 'so-1',
    name: 'House filter',
    category: 'single-origin',
    price: 650,
    origin: 'House coffee',
    process: 'Brewed to order',
    description: 'A balanced, easy-drinking cup with notes of cocoa and ripe fruit.',
    notes: ['Cocoa', 'Ripe fruit'],
    tag: 'House favourite',
    isSignature: true,
    image: houseFilter
  },
  {
    id: 'so-2',
    name: 'Seasonal pour-over',
    category: 'single-origin',
    price: 950,
    origin: 'Rotating coffee',
    process: 'Pour-over',
    description: 'A brighter cup, brewed by hand. Ask what we are pouring today.',
    notes: ['Citrus', 'Floral'],
    tag: 'Seasonal',
    isSignature: true,
    image: seasonalPourOver
  },
  {
    id: 'so-3',
    name: 'Decaf pour-over',
    category: 'single-origin',
    price: 850,
    origin: 'Decaffeinated coffee',
    process: 'Pour-over',
    description: 'All the pleasure of a slow brew, with the caffeine gently removed.',
    notes: ['Chocolate', 'Stone fruit'],
    tag: 'Decaf',
    isSignature: false,
    image: decafPourOver
  },
  {
    id: 'so-4',
    name: 'Coffee flight',
    category: 'single-origin',
    price: 1050,
    origin: 'A few coffees from the bar',
    process: 'Served as a tasting',
    description: 'A relaxed way to compare a few coffees. Ask our team what is on today.',
    notes: ['A little of everything'],
    tag: 'For sharing',
    isSignature: false,
    image: coffeeFlight
  },
  {
    id: 'esp-1',
    name: 'Cortado',
    category: 'espresso-craft',
    price: 550,
    origin: 'Espresso and steamed milk',
    process: 'Short and smooth',
    description: 'A little espresso, softened with warm milk.',
    notes: ['Chocolate', 'Soft milk'],
    tag: 'House favourite',
    isSignature: true,
    image: espressoBar
  },
  {
    id: 'esp-2',
    name: 'Flat white',
    category: 'espresso-craft',
    price: 650,
    origin: 'Double espresso and steamed milk',
    process: 'Served in a small cup',
    description: 'A smooth espresso with silky steamed milk.',
    notes: ['Toffee', 'Cocoa'],
    tag: 'House favourite',
    isSignature: true,
    image: flatWhite
  },
  {
    id: 'esp-3',
    name: 'Espresso',
    category: 'espresso-craft',
    price: 400,
    origin: 'Our espresso blend',
    process: 'Single or double',
    description: 'A small, full-flavoured cup, served just as it is.',
    notes: ['Cocoa', 'Caramel'],
    tag: 'Classic',
    isSignature: false,
    image: espresso
  },
  {
    id: 'esp-4',
    name: 'Cappuccino',
    category: 'espresso-craft',
    price: 600,
    origin: 'Espresso and steamed milk',
    process: 'Finished with cocoa, if you like',
    description: 'A comforting classic with a generous layer of soft foam.',
    notes: ['Cocoa', 'Milk'],
    tag: 'Classic',
    isSignature: false,
    image: cappuccino
  },
  {
    id: 'bot-1',
    name: 'Iced coffee',
    category: 'botanicals-cold',
    price: 650,
    origin: 'Cold-brewed coffee',
    process: 'Served over ice',
    description: 'Slow-steeped coffee, cool and easy to drink.',
    notes: ['Chocolate', 'Fruit'],
    tag: 'Seasonal',
    isSignature: true,
    image: icedCoffee
  },
  {
    id: 'bot-2',
    name: 'Citrus tonic',
    category: 'botanicals-cold',
    price: 750,
    origin: 'Espresso and sparkling tonic',
    process: 'Served over ice',
    description: 'Bright espresso, a splash of tonic and a twist of citrus.',
    notes: ['Citrus', 'Bubbly'],
    tag: 'Seasonal',
    isSignature: false,
    image: citrusTonic
  },
  {
    id: 'bot-3',
    name: 'Matcha latte',
    category: 'botanicals-cold',
    price: 850,
    origin: 'Matcha and your choice of milk',
    process: 'Hot or iced',
    description: 'A softly grassy matcha whisked fresh and served your way.',
    notes: ['Green tea', 'Creamy'],
    tag: 'Tea',
    isSignature: true,
    image: matchaLatte
  },
  {
    id: 'vien-1',
    name: 'Butter croissant',
    category: 'viennoiserie',
    price: 450,
    origin: 'Baked fresh',
    process: 'Made with butter',
    description: 'Crisp, golden layers with a soft centre. Especially good with coffee.',
    notes: ['Buttery', 'Flaky'],
    tag: 'Baked fresh',
    isSignature: true,
    image: butterCroissant
  },
  {
    id: 'vien-2',
    name: 'Cinnamon bun',
    category: 'viennoiserie',
    price: 500,
    origin: 'Baked fresh',
    process: 'Soft, spiced dough',
    description: 'A tender bun with cinnamon sugar and a lightly crisp edge.',
    notes: ['Cinnamon', 'Warm spice'],
    tag: 'Baked fresh',
    isSignature: false,
    image: cinnamonBun
  },
  {
    id: 'vien-3',
    name: 'Pain au chocolat',
    category: 'viennoiserie',
    price: 550,
    origin: 'Baked fresh',
    process: 'Chocolate in buttery pastry',
    description: 'Flaky pastry wrapped around a generous piece of chocolate.',
    notes: ['Chocolate', 'Buttery'],
    tag: 'Classic',
    isSignature: false,
    image: painAuChocolat
  },
  {
    id: 'pat-1',
    name: 'Seasonal fruit tart',
    category: 'desserts-tarts',
    price: 750,
    origin: 'Made in our kitchen',
    process: 'Changes with the season',
    description: 'A crisp pastry shell filled and topped with whatever fruit is at its best.',
    notes: ['Seasonal fruit', 'Pastry'],
    tag: 'Seasonal',
    isSignature: true,
    image: seasonalFruitTart
  },
  {
    id: 'pat-2',
    name: 'Chocolate cake',
    category: 'desserts-tarts',
    price: 700,
    origin: 'Made in our kitchen',
    process: 'Served by the slice',
    description: 'A rich, tender slice of chocolate cake. Best shared—or not.',
    notes: ['Chocolate', 'Soft crumb'],
    tag: 'House favourite',
    isSignature: true,
    image: chocolateCake
  },
  {
    id: 'kit-1',
    name: 'Mushroom toast',
    category: 'kitchen-brunch',
    price: 1150,
    origin: 'From our kitchen',
    process: 'Served on toasted bread',
    description: 'Warm mushrooms, herbs and a generous slice of good bread.',
    notes: ['Mushrooms', 'Herbs'],
    tag: 'Kitchen',
    isSignature: true,
    image: mushroomToast
  },
  {
    id: 'kit-2',
    name: 'Eggs on toast',
    category: 'kitchen-brunch',
    price: 1050,
    origin: 'From our kitchen',
    process: 'A cafe favourite',
    description: 'Eggs with greens and toast for a proper start to the day.',
    notes: ['Eggs', 'Greens'],
    tag: 'Kitchen',
    isSignature: false,
    image: eggsOnToast
  }
]
