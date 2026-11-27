const baseUrl = 'https://www.saucedemo.com/';
const routes = {
  login: '/',
  inventory: '/inventory.html',
  cart: '/cart.html',
  information: '/checkout-step-one.html',
  overview: '/checkout-step-two.html',
  complete: '/checkout-complete.html',
};

const credentials = username => ({ username, password: 'secret_sauce' });
const accounts = [
  { username: 'standard_user', sorting: 7, checkout: 17 },
  { username: 'problem_user', sorting: 8, checkout: 18 },
  { username: 'performance_glitch_user', sorting: 9, checkout: 19 },
  { username: 'error_user', sorting: 10, checkout: 20 },
  { username: 'visual_user', sorting: 11, checkout: 21 },
];

const products = {
  backpack: { id: 'sauce-labs-backpack', name: 'Sauce Labs Backpack' },
  bikeLight: { id: 'sauce-labs-bike-light', name: 'Sauce Labs Bike Light' },
};

const sorts = [
  { value: 'az', label: 'Name (A to Z)', by: 'name', direction: 1 },
  { value: 'za', label: 'Name (Z to A)', by: 'name', direction: -1 },
  { value: 'lohi', label: 'Price (low to high)', by: 'price', direction: 1 },
  { value: 'hilo', label: 'Price (high to low)', by: 'price', direction: -1 },
];

const checkoutCustomer = { firstName: 'Robby', lastName: 'Adriansyah', postalCode: '1234' };
const journeyCustomer = { firstName: 'Robby', lastName: 'Adriansyah Fadillah', postalCode: '40227' };
const validNegativeData = { firstName: 'oby', lastName: 'obbyy', postalCode: '12341234' };

const checkoutFailures = [
  { id: 38, title: 'First Name kosong', fields: ['firstName'], value: '', missing: 'First Name' },
  { id: 39, title: 'Last Name kosong', fields: ['lastName'], value: '', missing: 'Last Name' },
  { id: 40, title: 'Postal Code kosong', fields: ['postalCode'], value: '', missing: 'Postal Code' },
  { id: 41, title: 'semua field kosong', fields: Object.keys(validNegativeData), value: '', missing: 'First Name' },
  { id: 44, title: 'First Name hanya spasi', fields: ['firstName'], value: ' ', missing: 'First Name' },
  { id: 45, title: 'Last Name hanya spasi', fields: ['lastName'], value: ' ', missing: 'Last Name' },
  { id: 46, title: 'Postal Code hanya spasi', fields: ['postalCode'], value: ' ', missing: 'Postal Code' },
  { id: 47, title: 'semua field hanya spasi', fields: Object.keys(validNegativeData), value: ' ', missing: 'First Name' },
].map(({ fields, value, ...test }) => ({
  ...test,
  customer: { ...validNegativeData, ...Object.fromEntries(fields.map(field => [field, value])) },
}));

module.exports = {
  baseUrl, routes, credentials, accounts, products, sorts,
  checkoutCustomer, journeyCustomer, checkoutFailures,
};
