export interface Claimant {
    id: string;
    name: string;
    avatar: string;
    claimedAt: string;
    pickedUp?: boolean;
}

export interface FoodItem {
    id: string;
    name: string;
    shop: string;
    price: string;
    image: string;
    timeLeft: string; // Used for display "2H Left"
    diet: string; // 'Vegetarian' | 'Vegan' | 'None'
    
    // New Fields
    donorName: string; // The actual name of the user
    quantity?: string;
    expiryDate?: string;
    pickupWindow?: string; // Set by Donor
    status: 'AVAILABLE' | 'CLAIMED' | 'PICKED_UP' | 'PAUSED';
    claimedBy?: Claimant; // Legacy/Latest claimant
    claimants?: Claimant[]; // List of all claimants
}

export const foodItems: FoodItem[] = [
    {
        id: '1',
        name: 'Fresh Salad Bowl',
        shop: 'GREEN CAFE',
        donorName: 'Sarah Green',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop',
        timeLeft: '4H LEFT',
        diet: 'Vegetarian',
        quantity: '2 Bowls',
        expiryDate: 'Today, 6 PM',
        pickupWindow: '2:00 PM - 5:00 PM',
        status: 'AVAILABLE',
        claimants: []
    },
    {
        id: '2',
        name: 'Artisan Sourdough',
        shop: 'BAKEHOUSE',
        donorName: 'Mike Baker',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1585476263060-855885342ebf?q=80&w=400&auto=format&fit=crop',
        timeLeft: '8H LEFT',
        diet: 'Vegan',
        quantity: '3 Loaves',
        expiryDate: 'Tomorrow, 10 AM',
        pickupWindow: '4:00 PM - 7:00 PM',
        status: 'AVAILABLE',
        claimants: []
    },
    {
        id: '3',
        name: 'Veggie Pizza slices',
        shop: 'PIZZA CO',
        donorName: 'Mario Luigi',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop',
        timeLeft: '2H LEFT',
        diet: 'Vegetarian',
        quantity: '5 Slices',
        expiryDate: 'Today, 4 PM',
        pickupWindow: '1:00 PM - 3:00 PM',
        status: 'AVAILABLE',
        claimants: []
    },
    {
        id: '4',
        name: 'Mixed Fruit Cup',
        shop: 'FRUIT HUB',
        donorName: 'Jenny Fresh',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1502364271109-0a9a75a2a9df?q=80&w=400&auto=format&fit=crop',
        timeLeft: '6H LEFT',
        diet: 'Vegan',
        quantity: '4 Cups',
        expiryDate: 'Today, 8 PM',
        pickupWindow: '5:00 PM - 8:00 PM',
        status: 'AVAILABLE',
        claimants: []
    },
    {
        id: '5',
        name: 'Creamy Pasta',
        shop: 'PASTA BAR',
        donorName: 'Chef Giovanni',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=400&auto=format&fit=crop',
        timeLeft: '1H LEFT',
        diet: 'Vegetarian',
        quantity: '1 Box',
        expiryDate: 'Today, 3 PM',
        pickupWindow: '12:00 PM - 2:00 PM',
        status: 'AVAILABLE',
        claimants: []
    }
];