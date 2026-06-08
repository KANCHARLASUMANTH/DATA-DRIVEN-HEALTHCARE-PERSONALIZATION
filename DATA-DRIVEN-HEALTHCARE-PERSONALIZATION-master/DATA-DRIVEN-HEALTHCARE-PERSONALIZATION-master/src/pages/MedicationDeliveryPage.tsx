import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Search, ShoppingCart, Plus, Minus, X, AlertTriangle, Check, Clock, Package, Truck, Home, CreditCard, AlertCircle } from 'lucide-react';

// Mock medication data
const medications = [
  {
    id: 1,
    name: 'Aspirin',
    description: 'Pain reliever and fever reducer',
    price: 8.99,
    image: 'https://images.pexels.com/photos/139398/pexels-photo-139398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Pain Relief',
    requiresPrescription: false
  },
  {
    id: 2,
    name: 'Amoxicillin',
    description: 'Antibiotic to treat various infections',
    price: 12.50,
    image: 'https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Antibiotics',
    requiresPrescription: true
  },
  {
    id: 3,
    name: 'Multivitamin',
    description: 'Complete daily vitamin supplement',
    price: 15.99,
    image: 'https://images.pexels.com/photos/4047168/pexels-photo-4047168.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Vitamins & Supplements',
    requiresPrescription: false
  },
  {
    id: 4,
    name: 'Lisinopril',
    description: 'Medication for high blood pressure',
    price: 14.75,
    image: 'https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Blood Pressure',
    requiresPrescription: true
  },
  {
    id: 5,
    name: 'Ibuprofen',
    description: 'Anti-inflammatory pain reliever',
    price: 7.99,
    image: 'https://images.pexels.com/photos/139398/pexels-photo-139398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Pain Relief',
    requiresPrescription: false
  },
  {
    id: 6,
    name: 'Vitamin D3',
    description: 'Supports bone health and immune system',
    price: 9.50,
    image: 'https://images.pexels.com/photos/4047168/pexels-photo-4047168.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Vitamins & Supplements',
    requiresPrescription: false
  },
  {
    id: 7,
    name: 'Loratadine',
    description: 'Non-drowsy allergy relief',
    price: 10.25,
    image: 'https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Allergies',
    requiresPrescription: false
  },
  {
    id: 8,
    name: 'Metformin',
    description: 'Helps control blood sugar levels',
    price: 13.99,
    image: 'https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Diabetes',
    requiresPrescription: true
  }
];

// All categories derived from medications
const categories = [...new Set(medications.map(med => med.category))];

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  requiresPrescription: boolean;
};

type CheckoutStep = 'cart' | 'shipping' | 'payment' | 'confirmation';

const MedicationDeliveryPage = () => {
  const { isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('cart');
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    uploadedPrescription: null as File | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  // Filter medications based on search query and selected category
  const filteredMedications = medications.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         med.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '' || med.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  const handleAddToCart = (medication: typeof medications[0]) => {
    const existingItem = cart.find(item => item.id === medication.id);
    if (existingItem) {
      // Increase quantity if item already in cart
      setCart(cart.map(item => 
        item.id === medication.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      // Add new item to cart
      setCart([...cart, { 
        id: medication.id, 
        name: medication.name, 
        price: medication.price, 
        quantity: 1,
        requiresPrescription: medication.requiresPrescription
      }]);
    }
    // Show cart when adding items
    setShowCart(true);
  };
  
  const handleRemoveFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };
  
  const handleQuantityChange = (id: number, change: number) => {
    const updatedCart = cart.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setCart(updatedCart);
  };
  
  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const shippingFee = subtotal > 50 ? 0 : 5.99;
    return subtotal + shippingFee;
  };
  
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData({ ...formData, uploadedPrescription: e.target.files[0] });
    }
  };
  
  const handleCheckout = () => {
    setShowCart(false);
    setCurrentStep('shipping');
  };
  
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call to place order
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderPlaced(true);
      setCurrentStep('confirmation');
      // Clear cart after order is placed
      setCart([]);
    }, 2000);
  };
  
  const requiresPrescription = cart.some(item => item.requiresPrescription);
  
  // Render order confirmation step
  const renderConfirmation = () => (
    <div className="max-w-2xl mx-auto text-center">
      <div className={`mb-8 w-20 h-20 rounded-full mx-auto flex items-center justify-center ${
        theme === 'dark' ? 'bg-green-900' : 'bg-green-100'
      }`}>
        <Check size={40} className="text-green-600" />
      </div>
      
      <h2 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        Your Order Has Been Placed!
      </h2>
      
      <p className={`mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
        Thank you for your order. We're processing it now and will deliver your medications soon.
      </p>
      
      <div className={`p-6 rounded-xl mb-8 ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Order #12345</h3>
          <span className={`px-3 py-1 rounded-full text-sm ${
            theme === 'dark' ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800'
          }`}>
            Processing
          </span>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
              theme === 'dark' ? 'bg-slate-600' : 'bg-blue-100'
            }`}>
              <Clock size={20} className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} />
            </div>
            <div className="text-left">
              <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Order Confirmed</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>We've received your order</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
              theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'
            }`}>
              <Package size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
            </div>
            <div className="text-left">
              <p className={`font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'}`}>Order Processing</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Your medications are being prepared</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
              theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'
            }`}>
              <Truck size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
            </div>
            <div className="text-left">
              <p className={`font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'}`}>Out for Delivery</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Estimated delivery: Tomorrow</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => {
            setCurrentStep('cart');
            setOrderPlaced(false);
          }}
          className={`px-6 py-3 rounded-md ${
            theme === 'dark'
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-green-500 hover:bg-green-600'
          } text-white transition duration-200`}
        >
          Order More Medications
        </button>
        
        <button
          onClick={() => {
            window.location.href = '/';
          }}
          className={`px-6 py-3 rounded-md ${
            theme === 'dark'
              ? 'bg-slate-600 hover:bg-slate-700'
              : 'bg-gray-200 hover:bg-gray-300'
          } transition duration-200`}
        >
          Return to Home
        </button>
      </div>
    </div>
  );
  
  // Render checkout steps (shipping & payment)
  const renderCheckout = () => {
    if (currentStep === 'shipping') {
      return (
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Shipping Information
            </h2>
            <button
              onClick={() => {
                setCurrentStep('cart');
                setShowCart(true);
              }}
              className={`flex items-center text-sm ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <ShoppingCart size={16} className="mr-1" />
              Back to Cart
            </button>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => {
            e.preventDefault();
            setCurrentStep('payment');
          }}>
            <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                <Home size={20} className="mr-2" /> Delivery Address
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Full Name*
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleFormChange}
                    required
                    className={`w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Phone Number*
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    className={`w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                  />
                </div>
              </div>
              
              <div className="mt-6">
                <label htmlFor="address" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Street Address*
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleFormChange}
                  required
                  className={`w-full p-3 rounded-md ${
                    theme === 'dark'
                      ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                      : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                  } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label htmlFor="city" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    City*
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleFormChange}
                    required
                    className={`w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                  />
                </div>
                
                <div>
                  <label htmlFor="zipCode" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    ZIP / Postal Code*
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleFormChange}
                    required
                    className={`w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                  />
                </div>
              </div>
            </div>
            
            {requiresPrescription && (
              <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
                <div className="flex items-start mb-4">
                  <AlertTriangle size={20} className={`mr-2 flex-shrink-0 mt-0.5 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-500'}`} />
                  <div>
                    <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      Prescription Required
                    </h3>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      Some items in your cart require a valid prescription. Please upload it below.
                    </p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Upload Prescription*
                  </label>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    required
                    className={`w-full p-2 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200`}
                  />
                  <p className={`mt-2 text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    Accepted formats: JPG, PNG, PDF. Max size: 5MB
                  </p>
                </div>
              </div>
            )}
            
            <div className="flex justify-end">
              <button
                type="submit"
                className={`px-6 py-3 rounded-md ${
                  theme === 'dark'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-green-500 hover:bg-green-600'
                } text-white transition duration-200`}
              >
                Continue to Payment
              </button>
            </div>
          </form>
        </div>
      );
    } else if (currentStep === 'payment') {
      return (
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Payment Details
            </h2>
            <button
              onClick={() => setCurrentStep('shipping')}
              className={`flex items-center text-sm ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                <path d="M19 12H5"></path>
                <path d="M12 19l-7-7 7-7"></path>
              </svg>
              Back to Shipping
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <form className="space-y-6" onSubmit={handlePlaceOrder}>
                <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    <CreditCard size={20} className="mr-2" /> Payment Method
                  </h3>
                  
                  <div className="mb-6">
                    <label htmlFor="cardNumber" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      Card Number*
                    </label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleFormChange}
                      placeholder="1234 5678 9012 3456"
                      required
                      className={`w-full p-3 rounded-md ${
                        theme === 'dark'
                          ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                          : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                      } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="cardExpiry" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                        Expiration Date*
                      </label>
                      <input
                        type="text"
                        id="cardExpiry"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleFormChange}
                        placeholder="MM/YY"
                        required
                        className={`w-full p-3 rounded-md ${
                          theme === 'dark'
                            ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                            : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                        } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="cardCvc" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                        CVC/CVV*
                      </label>
                      <input
                        type="text"
                        id="cardCvc"
                        name="cardCvc"
                        value={formData.cardCvc}
                        onChange={handleFormChange}
                        placeholder="123"
                        required
                        className={`w-full p-3 rounded-md ${
                          theme === 'dark'
                            ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                            : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                        } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-6 py-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'bg-green-500 hover:bg-green-600'
                    } text-white transition duration-200 flex items-center`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      'Place Order'
                    )}
                  </button>
                </div>
              </form>
            </div>
            
            <div>
              <div className={`rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm p-6`}>
                <h3 className={`font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Order Summary</h3>
                
                {cart.map((item) => (
                  <div key={item.id} className={`flex justify-between items-center py-2 ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'} border-b last:border-b-0`}>
                    <div>
                      <p className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                        {item.name} {item.quantity > 1 && `(${item.quantity})`}
                      </p>
                      {item.requiresPrescription && (
                        <span className={`text-xs ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`}>
                          Prescription required
                        </span>
                      )}
                    </div>
                    <p className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
                
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Subtotal</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>${calculateSubtotal().toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Shipping</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                      {calculateSubtotal() > 50 ? 'Free' : '$5.99'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between font-semibold pt-4 border-t border-gray-200">
                    <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Total</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };
  
  return (
    <div>
      {!isAuthenticated ? (
        <div className={`rounded-xl p-8 text-center ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-md`}>
          <AlertCircle size={48} className={`mx-auto mb-4 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-500'}`} />
          <h2 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Please Sign In to Order Medications
          </h2>
          <p className={`mb-6 max-w-md mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            You need to be signed in to order medications and access our delivery service.
          </p>
          <a 
            href="/auth" 
            className={`inline-block px-6 py-3 rounded-md ${
              theme === 'dark'
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-green-500 hover:bg-green-600'
            } text-white transition duration-200`}
          >
            Sign In
          </a>
        </div>
      ) : orderPlaced || currentStep === 'confirmation' ? (
        renderConfirmation()
      ) : currentStep !== 'cart' ? (
        renderCheckout()
      ) : (
        <>
          {/* Main Content - Medications Listing */}
          <div className={`rounded-xl p-8 mb-10 ${theme === 'dark' ? 'bg-slate-700' : 'bg-gradient-to-r from-green-50 to-blue-50'}`}>
            <h1 className={`text-3xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Medication Delivery Service
            </h1>
            <p className={`max-w-2xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Order your prescriptions and over-the-counter medications with our convenient delivery service. All medications are dispensed by licensed pharmacists and delivered securely to your door.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-2/3">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div className="relative flex-grow w-full">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Search size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
                  </div>
                  <input
                    type="text"
                    placeholder="Search medications..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 rounded-md ${
                      theme === 'dark' 
                        ? 'bg-slate-800 text-white placeholder-gray-400 border-slate-600'
                        : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                  />
                </div>
                
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className={`p-2 rounded-md w-full md:w-auto ${
                    theme === 'dark'
                      ? 'bg-slate-800 text-white border-slate-600'
                      : 'bg-white text-gray-900 border-gray-300'
                  } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredMedications.map((medication) => (
                  <div 
                    key={medication.id} 
                    className={`rounded-xl overflow-hidden shadow-sm ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}
                  >
                    <img 
                      src={medication.image} 
                      alt={medication.name} 
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-5">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{medication.name}</h3>
                          <p className={`mt-1 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{medication.description}</p>
                        </div>
                        <span className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>${medication.price.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        {medication.requiresPrescription && (
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            theme === 'dark' ? 'bg-yellow-900 text-yellow-300' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            Prescription Required
                          </span>
                        )}
                        
                        <button
                          onClick={() => handleAddToCart(medication)}
                          className={`ml-auto px-3 py-2 rounded-md ${
                            theme === 'dark'
                              ? 'bg-green-600 hover:bg-green-700'
                              : 'bg-green-500 hover:bg-green-600'
                          } text-white transition duration-200 flex items-center`}
                        >
                          <Plus size={16} className="mr-1" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {filteredMedications.length === 0 && (
                  <div className={`col-span-2 p-8 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} text-center`}>
                    <p className={`text-lg mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      No medications found matching your search.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('');
                      }}
                      className={`px-4 py-2 rounded-md ${
                        theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-gray-200 hover:bg-gray-300'
                      } transition duration-200`}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            {/* Shopping Cart */}
            <div className="md:w-1/3 relative">
              <div className={`sticky top-24 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm overflow-hidden`}>
                <div className={`p-4 ${theme === 'dark' ? 'bg-slate-800' : 'bg-green-50'} flex justify-between items-center`}>
                  <h2 className={`font-bold flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    <ShoppingCart size={20} className="mr-2" />
                    Shopping Cart {cart.length > 0 && `(${cart.length})`}
                  </h2>
                  {cart.length > 0 && (
                    <button
                      onClick={() => setShowCart(!showCart)}
                      className={`text-sm ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      {showCart ? 'Hide' : 'Show'}
                    </button>
                  )}
                </div>
                
                {cart.length === 0 ? (
                  <div className="p-6 text-center">
                    <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      Your cart is empty
                    </p>
                    <button
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className={`px-4 py-2 rounded-md ${
                        theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-gray-200 hover:bg-gray-300'
                      } transition duration-200`}
                    >
                      Browse Medications
                    </button>
                  </div>
                ) : showCart ? (
                  <div>
                    <div className="p-4 max-h-80 overflow-y-auto">
                      {cart.map((item) => (
                        <div 
                          key={item.id} 
                          className={`flex justify-between items-center py-3 ${
                            theme === 'dark' ? 'border-gray-600' : 'border-gray-200'
                          } border-b last:border-b-0`}
                        >
                          <div className="flex-grow">
                            <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{item.name}</h3>
                            <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>${item.price.toFixed(2)}</p>
                            {item.requiresPrescription && (
                              <span className={`text-xs ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`}>
                                Prescription required
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center">
                            <div className="flex items-center mr-4">
                              <button
                                onClick={() => handleQuantityChange(item.id, -1)}
                                className={`p-1 rounded-md ${
                                  theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-gray-200 hover:bg-gray-300'
                                } transition duration-200`}
                                aria-label="Decrease quantity"
                              >
                                <Minus size={14} />
                              </button>
                              <span className={`mx-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{item.quantity}</span>
                              <button
                                onClick={() => handleQuantityChange(item.id, 1)}
                                className={`p-1 rounded-md ${
                                  theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-gray-200 hover:bg-gray-300'
                                } transition duration-200`}
                                aria-label="Increase quantity"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            
                            <button
                              onClick={() => handleRemoveFromCart(item.id)}
                              className={`p-1 rounded-md ${
                                theme === 'dark' ? 'text-red-400 hover:bg-red-900 hover:text-red-300' : 'text-red-500 hover:bg-red-100'
                              } transition duration-200`}
                              aria-label="Remove from cart"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className={`p-4 ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-50'}`}>
                      <div className="flex justify-between mb-2">
                        <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Subtotal:</span>
                        <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>${calculateSubtotal().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between mb-4">
                        <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Shipping:</span>
                        <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                          {calculateSubtotal() > 50 ? 'Free' : '$5.99'}
                        </span>
                      </div>
                      <div className="flex justify-between text-lg font-bold">
                        <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Total:</span>
                        <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>${calculateTotal().toFixed(2)}</span>
                      </div>
                      
                      <button
                        onClick={handleCheckout}
                        className={`w-full mt-4 py-2 rounded-md ${
                          theme === 'dark'
                            ? 'bg-green-600 hover:bg-green-700'
                            : 'bg-green-500 hover:bg-green-600'
                        } text-white transition duration-200`}
                      >
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4">
                    <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      {cart.length} {cart.length === 1 ? 'item' : 'items'} in cart
                    </p>
                    <div className="flex justify-between font-semibold mt-2">
                      <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Total:</span>
                      <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>${calculateTotal().toFixed(2)}</span>
                    </div>
                    <button
                      onClick={handleCheckout}
                      className={`w-full mt-4 py-2 rounded-md ${
                        theme === 'dark'
                          ? 'bg-green-600 hover:bg-green-700'
                          : 'bg-green-500 hover:bg-green-600'
                      } text-white transition duration-200`}
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MedicationDeliveryPage;