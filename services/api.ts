
import { Product } from '../types';

// IMPORTANT: The `priceId` values below are placeholders.
// You must replace them with a real Price ID from your Stripe account for checkout to work.
// 1. Log in to your Stripe Dashboard.
// 2. Go to the "Products" section.
// 3. Add a new product for each item below (e.g., "Quantum Sofa").
// 4. Set the price and get the Price ID (it looks like `price_xxxxxxxx`).
// 5. Paste that ID here.

const products: Product[] = [
    { id: 1, name: 'Quantum Sofa', description: 'A sofa that exists in multiple states of comfort simultaneously.', price: 2999, imageUrl: 'https://images.unsplash.com/photo-1729073321155-3980c724be1b?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Living Room', priceId: 'price_1PqA6PK7a5jZ6X9Y2ZqY1XyA' },
    { id: 2, name: 'Gravity Desk', description: 'Work in zero-g with this sleek, magnetic desk.', price: 1799, imageUrl: 'https://images.unsplash.com/photo-1623679072629-3aaa0192a391?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Office', priceId: 'price_1PqA7OK7a5jZ6X9Y3ZqY2XyB' },
    { id: 3, name: 'Nebula Bed', description: 'Drift off to sleep among the stars on this celestial bed frame.', price: 2499, imageUrl: 'https://plus.unsplash.com/premium_photo-1684445035187-c4bc7c96bc5d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Bedroom', priceId: 'price_1PqA8LK7a5jZ6X9Y4ZqY3XyC' },
    { id: 4, name: 'Chrono Chair', description: 'A chair that adapts to your posture over time.', price: 899, imageUrl: 'https://images.unsplash.com/photo-1612372606404-0ab33e7187ee?q=80&w=678&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Office', priceId: 'price_1PqA9JK7a5jZ6X9Y5ZqY4XyD' },
    { id: 5, name: 'Singularity Table', description: 'A coffee table with an impossibly deep, matte black finish.', price: 1299, imageUrl: 'https://images.unsplash.com/photo-1594125674956-61a9b49c8ecc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Living Room', priceId: 'price_1PqAAIK7a5jZ6X9Y6ZqY5XyE' },
    { id: 6, name: 'Eclipse Lamp', description: 'Adjustable lighting that mimics solar and lunar eclipses.', price: 499, imageUrl: 'https://plus.unsplash.com/premium_photo-1672166939372-5b16118eee45?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Lighting', priceId: 'price_1PqABHK7a5jZ6X9Y7ZqY6XyF' },
    { id: 7, name: 'Aura Bookshelf', description: 'A bookshelf that gently glows, illuminating your collection.', price: 1599, imageUrl: 'https://images.unsplash.com/photo-1593430980369-68efc5a5eb34?q=80&w=1185&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Storage', priceId: 'price_1PqACHK7a5jZ6X9Y8ZqY7XyG' },
    { id: 8, name: 'Vortex Dining Table', description: 'A mesmerizing centerpiece for any modern dining room.', price: 3499, imageUrl: 'https://images.unsplash.com/photo-1505409628601-edc9af17fda6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Dining', priceId: 'price_1PqADGK7a5jZ6X9Y9ZqY8XyH' },
    { id: 9, name: 'Pulsar Accent Chair', description: 'A vibrant, comfortable chair that makes a statement.', price: 1199, imageUrl: 'https://plus.unsplash.com/premium_photo-1705479742826-cb265b9d6999?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Living Room', priceId: 'price_1PqAEFK7a5jZ6X9YAZqY9XyI' },
];

const simulateDelay = <T,>(data: T, delay: number = 500): Promise<T> => {
    return new Promise(resolve => setTimeout(() => resolve(data), delay));
};

export const api = {
    getProducts: (searchTerm: string = ''): Promise<Product[]> => {
        const lowercasedTerm = searchTerm.toLowerCase();
        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(lowercasedTerm) ||
            product.description.toLowerCase().includes(lowercasedTerm) ||
            product.category.toLowerCase().includes(lowercasedTerm)
        );
        return simulateDelay(filteredProducts);
    }
};