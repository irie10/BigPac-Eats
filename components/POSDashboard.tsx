

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useTranslation } from '../../contexts/TranslationContext';
import { PlusCircleIcon, UtensilsIcon, CheckCircleIcon, XMarkIcon, CreditCardIcon, TrashIcon, CameraIcon } from './Icons'; // Added TrashIcon, CameraIcon
import { MenuItem } from '../App'; // Import MenuItem from App.tsx

// --- Type Definitions ---
// Re-defining locally for clarity, or could import from App if needed
type OrderStatus = 'New' | 'Preparing' | 'Ready' | 'Picked Up';

interface FestivalOrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface FestivalOrder {
  id: string;
  customerName: string;
  items: FestivalOrderItem[];
  total: number;
  status: OrderStatus;
  timestamp: number; // For sorting, e.g., by oldest first
}

// All possible categories, imported directly from App or redefined here if App.tsx doesn't export them
const allMenuCategories: MenuItem['category'][] = ['Burgers', 'Tacos', 'Drinks', 'Sides', 'Desserts', 'Main Courses', 'Pizza', 'Barbecue'];


// --- MenuFormModal Component ---
interface MenuFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: MenuItem) => void;
  initialItem?: MenuItem;
}

const MenuFormModal: React.FC<MenuFormModalProps> = ({ isOpen, onClose, onSave, initialItem }) => {
  const { t } = useTranslation();
  const [name, setName] = useState(initialItem?.name || '');
  const [description, setDescription] = useState(initialItem?.description || '');
  const [price, setPrice] = useState(initialItem?.price || 0);
  const [imageUrl, setImageUrl] = useState(initialItem?.imageUrl || '');
  const [category, setCategory] = useState<MenuItem['category']>(initialItem?.category || 'Burgers');

  useEffect(() => {
    setName(initialItem?.name || '');
    setDescription(initialItem?.description || '');
    setPrice(initialItem?.price || 0);
    setImageUrl(initialItem?.imageUrl || '');
    setCategory(initialItem?.category || 'Burgers');
  }, [initialItem]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || price <= 0 || !category) {
      alert(t('fillAllRequiredFields'));
      return;
    }

    const newItem: MenuItem = {
      id: initialItem?.id || Date.now().toString(), // Use existing ID if editing, new unique ID if adding
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price.toFixed(2)), // Ensure price is a number with 2 decimal places
      imageUrl: imageUrl.trim() || t('defaultImageUrl'), // Use default if empty
      category: category,
    };
    onSave(newItem);
    onClose();
  }, [name, description, price, imageUrl, category, initialItem, onSave, onClose, t]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-700 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 rounded-full p-1"
          aria-label={t('cancel')}
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
        <h3 className="text-3xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3 text-center">
          {initialItem ? t('editMenuItemTitle') : t('addMenuItemTitle')}
        </h3>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <div>
            <label htmlFor="item-name" className="block text-gray-300 text-sm font-semibold mb-2">{t('itemName')}</label>
            <input
              type="text"
              id="item-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('itemName')}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              required
            />
          </div>
          <div>
            <label htmlFor="item-description" className="block text-gray-300 text-sm font-semibold mb-2">{t('itemDescription')}</label>
            <textarea
              id="item-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('itemDescription')}
              rows={3}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              required
            ></textarea>
          </div>
          <div>
            <label htmlFor="item-price" className="block text-gray-300 text-sm font-semibold mb-2">{t('itemPrice')}</label>
            <input
              type="number"
              id="item-price"
              value={price}
              onChange={(e) => setPrice(parseFloat(e.target.value))}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              required
            />
          </div>
          <div>
            <label htmlFor="item-image-url" className="block text-gray-300 text-sm font-semibold mb-2">{t('itemImageUrl')}</label>
            <input
              type="text"
              id="item-image-url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder={t('itemImageUrl')}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
            {imageUrl && <img src={imageUrl} alt="Item preview" className="mt-2 w-24 h-24 object-cover rounded-md" />}
          </div>
          <div>
            <label htmlFor="item-category" className="block text-gray-300 text-sm font-semibold mb-2">{t('category')}</label>
            <select
              id="item-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as MenuItem['category'])}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              required
            >
              {allMenuCategories.map(cat => (
                <option key={cat} value={cat}>{t(cat.toLowerCase() as any)}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-center gap-4 mt-6">
            <button
              type="submit"
              className="bg-[#EF4444] text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              aria-label={t('saveChanges')}
            >
              <CheckCircleIcon className="w-5 h-5" /> {t('saveChanges')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-600 text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              aria-label={t('cancel')}
            >
              <XMarkIcon className="w-5 h-5" /> {t('cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- POSDashboard Component ---
interface POSDashboardProps {
  onBackToMenu: () => void;
  menuItems: MenuItem[]; // Pass menuItems for order simulation and menu management
  addMenuItem: (newItem: Omit<MenuItem, 'id'>) => void;
  editMenuItem: (updatedItem: MenuItem) => void;
  deleteMenuItem: (itemId: string) => void;
}

const POSDashboard: React.FC<POSDashboardProps> = ({ onBackToMenu, menuItems, addMenuItem, editMenuItem, deleteMenuItem }) => {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<FestivalOrder[]>([]);
  const [nextOrderId, setNextOrderId] = useState(1);
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'All'>('All');

  // State for Menu Management Modal
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [currentEditingItem, setCurrentEditingItem] = useState<MenuItem | undefined>(undefined);


  // Simulated Sales Data
  const [dailySales, setDailySales] = useState<number>(0);
  const [monthlySales, setMonthlySales] = useState<number>(0);
  const [totalTransactions, setTotalTransactions] = useState<number>(0);

  // Memoized counts for the dashboard
  const newOrdersCount = useMemo(() => orders.filter(order => order.status === 'New').length, [orders]);
  const preparingOrdersCount = useMemo(() => orders.filter(order => order.status === 'Preparing').length, [orders]);
  const readyForPickupOrdersCount = useMemo(() => orders.filter(order => order.status === 'Ready').length, [orders]);

  const customerNames = useMemo(() => [
    'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Heidi', 'Ivan', 'Judy'
  ], []);

  const simulateNewOrder = useCallback(() => {
    // Ensure menuItems is not empty
    if (menuItems.length === 0) {
      console.warn('Cannot simulate new order: Menu items are empty.');
      return;
    }

    const randomCustomerName = `${t('customerNamePrefix')} ${customerNames[Math.floor(Math.random() * customerNames.length)]}`;
    
    // Simulate 1 to 3 unique items for the order
    const numItems = Math.floor(Math.random() * 3) + 1;
    const selectedItems: FestivalOrderItem[] = [];
    const availableItems = [...menuItems]; // Copy to avoid modifying original
    let orderTotal = 0;

    for (let i = 0; i < numItems; i++) {
      if (availableItems.length === 0) break;

      const randomIndex = Math.floor(Math.random() * availableItems.length);
      const menuItem = availableItems[randomIndex];
      const quantity = Math.floor(Math.random() * 2) + 1; // 1 or 2 of each item

      selectedItems.push({
        name: menuItem.name,
        quantity: quantity,
        price: menuItem.price
      });
      orderTotal += menuItem.price * quantity;

      availableItems.splice(randomIndex, 1); // Remove item to avoid duplicates
    }

    if (selectedItems.length === 0) {
      // Fallback if not enough menuItems or selectedItems become empty due to logic
      console.warn('Could not simulate order: No items selected for order, possibly due to insufficient menu items.');
      return;
    }

    const newOrder: FestivalOrder = {
      id: `BP-ORD-${nextOrderId.toString().padStart(4, '0')}`,
      customerName: randomCustomerName,
      items: selectedItems,
      total: orderTotal,
      status: 'New',
      timestamp: Date.now(),
    };

    setOrders(prevOrders => [...prevOrders, newOrder].sort((a, b) => a.timestamp - b.timestamp)); // Sort by oldest first
    setNextOrderId(prevId => prevId + 1);

    // Update simulated sales
    setDailySales(prev => prev + orderTotal);
    setMonthlySales(prev => prev + orderTotal);
    setTotalTransactions(prev => prev + 1);

  }, [nextOrderId, menuItems, customerNames, t]);

  const updateOrderStatus = useCallback((orderId: string, newStatus: OrderStatus) => {
    setOrders(prevOrders => {
      const updatedOrders = prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      );
      // If order is picked up, remove it from the active list
      return updatedOrders.filter(order => !(order.id === orderId && newStatus === 'Picked Up'));
    });
  }, []);

  const filteredOrders = useMemo(() => {
    if (filterStatus === 'All') {
      return orders;
    }
    return orders.filter(order => order.status === filterStatus);
  }, [orders, filterStatus]);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'New': return 'bg-blue-600';
      case 'Preparing': return 'bg-yellow-600';
      case 'Ready': return 'bg-green-600';
      case 'Picked Up': return 'bg-gray-600'; // Should ideally be filtered out, but for completeness
      default: return 'bg-gray-500';
    }
  };

  const handleResetDailySales = useCallback(() => {
    if (window.confirm(t('confirmResetDailySales'))) {
        setDailySales(0);
    }
  }, [t]);

  const handleResetMonthlySales = useCallback(() => {
    if (window.confirm(t('confirmResetMonthlySales'))) {
        setMonthlySales(0);
        setDailySales(0); // Optionally reset daily too
        setTotalTransactions(0); // Optionally reset transactions too
    }
  }, [t]);

  // Menu Management Handlers
  const handleAddMenuItemClick = useCallback(() => {
    setCurrentEditingItem(undefined); // Clear any previous editing item
    setShowMenuModal(true);
  }, []);

  const handleEditMenuItemClick = useCallback((item: MenuItem) => {
    setCurrentEditingItem(item);
    setShowMenuModal(true);
  }, []);

  const handleSaveMenuItem = useCallback((item: MenuItem) => {
    if (currentEditingItem) {
      editMenuItem(item); // Update existing item
      alert(t('itemUpdatedSuccessfully'));
    } else {
      addMenuItem(item); // Add new item
      alert(t('itemAddedSuccessfully'));
    }
    setShowMenuModal(false);
  }, [addMenuItem, editMenuItem, currentEditingItem, t]);

  const handleDeleteMenuItemClick = useCallback((itemId: string, itemName: string) => {
    if (window.confirm(t('confirmDeleteItem', { itemName }))) {
      deleteMenuItem(itemId);
      alert(t('itemRemovedSuccessfully'));
    }
  }, [deleteMenuItem, t]);


  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-5xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3">
          {t('posDashboard')}
        </h2>
        <p className="text-gray-300 mb-6">
          {t('posDashboardIntro')}
        </p>

        {/* Sales Summary */}
        <section className="mb-8 p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700" aria-labelledby="sales-summary-heading">
            <h3 id="sales-summary-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
                {t('salesSummary')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-gray-700 rounded-lg">
                    <p className="text-md font-medium text-gray-300">{t('dailySales')}</p>
                    <p className="text-3xl font-bold text-green-400">${dailySales.toFixed(2)}</p>
                    <button onClick={handleResetDailySales} className="text-sm text-gray-400 hover:text-red-400 mt-2 focus:outline-none focus:ring-2 focus:ring-red-400 rounded-md" aria-label={t('resetDailySales')}>
                        {t('resetDailySales')}
                    </button>
                </div>
                <div className="p-3 bg-gray-700 rounded-lg">
                    <p className="text-md font-medium text-gray-300">{t('monthlySales')}</p>
                    <p className="text-3xl font-bold text-green-400">${monthlySales.toFixed(2)}</p>
                    <button onClick={handleResetMonthlySales} className="text-sm text-gray-400 hover:text-red-400 mt-2 focus:outline-none focus:ring-2 focus:ring-red-400 rounded-md" aria-label={t('resetMonthlySales')}>
                        {t('resetMonthlySales')}
                    </button>
                </div>
                <div className="p-3 bg-gray-700 rounded-lg">
                    <p className="text-md font-medium text-gray-300">{t('totalTransactions')}</p>
                    <p className="text-3xl font-bold text-blue-400">{totalTransactions}</p>
                </div>
            </div>
        </section>

        {/* Dashboard Overview - Orders */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8" aria-label="Order Summary">
          <div className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700 flex flex-col items-center justify-center" aria-live="polite">
            <h3 className="text-xl font-semibold text-gray-50 mb-1">{t('newOrders')}</h3>
            <span className="text-4xl font-bold text-blue-400">{newOrdersCount}</span>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700 flex flex-col items-center justify-center" aria-live="polite">
            <h3 className="text-xl font-semibold text-gray-50 mb-1">{t('preparingOrders')}</h3>
            <span className="text-4xl font-bold text-yellow-400">{preparingOrdersCount}</span>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700 flex flex-col items-center justify-center" aria-live="polite">
            <h3 className="text-xl font-semibold text-gray-50 mb-1">{t('readyForPickup')}</h3>
            <span className="text-4xl font-bold text-green-400">{readyForPickupOrdersCount}</span>
          </div>
        </section>

        {/* Simulate POS Order Button */}
        <div className="mb-8 flex justify-center">
          <button
            onClick={simulateNewOrder}
            className="bg-[#FACC15] text-gray-900 px-6 py-3 rounded-full text-lg font-bold hover:bg-[#EAC000] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15] flex items-center gap-2"
            aria-label={t('simulatePOSOrder')}
          >
            <PlusCircleIcon className="w-6 h-6" /> {t('simulatePOSOrder')}
          </button>
        </div>

        {/* Order List */}
        <section aria-labelledby="active-orders-heading">
          <h3 id="active-orders-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
            {t('allOrders')}
          </h3>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-6" role="group" aria-label="Filter orders by status">
            {['All', 'New', 'Preparing', 'Ready'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status as OrderStatus | 'All')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15]
                  ${filterStatus === status
                    ? 'bg-[#EF4444] text-white'
                    : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}
                `}
                aria-pressed={filterStatus === status}
                aria-label={`${t('filterByStatus')}: ${t(status.toLowerCase() as any)}`}
              >
                {t(status.toLowerCase() as any)}
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <p className="text-gray-400 text-center py-8">{t('noActiveOrders')}</p>
          ) : (
            <ul className="space-y-4" aria-live="polite">
              {filteredOrders.map(order => (
                <li key={order.id} className="bg-gray-800 p-5 rounded-lg shadow-md border border-gray-700 flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-grow mb-4 md:mb-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-mono text-gray-400">{t('orderId')}:</span>
                      <span className="text-lg font-bold text-gray-50">{order.id}</span>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)} text-white ml-2`}>
                        {t(order.status.toLowerCase() as any)}
                      </span>
                    </div>
                    <p className="text-gray-300 text-md mb-1">
                      {t('customer')}: <span className="font-semibold text-white">{order.customerName}</span>
                    </p>
                    <p className="text-gray-400 text-sm mb-2">
                      {t('items')}: {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                    </p>
                    <p className="text-xl font-extrabold text-[#FACC15]">{t('total')}: ${order.total.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    {order.status === 'New' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'Preparing')}
                        className="bg-yellow-500 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold hover:bg-yellow-600 transition-colors flex items-center justify-center gap-1"
                        aria-label={`${t('markAsPreparing')} ${order.id}`}
                      >
                        <UtensilsIcon className="w-4 h-4" /> {t('markAsPreparing')}
                      </button>
                    )}
                    {order.status === 'Preparing' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'Ready')}
                        className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-1"
                        aria-label={`${t('markAsReady')} ${order.id}`}
                      >
                        <CheckCircleIcon className="w-4 h-4" /> {t('markAsReady')}
                      </button>
                    )}
                    {order.status === 'Ready' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'Picked Up')}
                        className="bg-gray-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center gap-1"
                        aria-label={`${t('markAsPickedUp')} ${order.id}`}
                      >
                        <XMarkIcon className="w-4 h-4" /> {t('markAsPickedUp')}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Menu Management Section */}
        <section className="mt-8 p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700" aria-labelledby="menu-management-heading">
            <h3 id="menu-management-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
                {t('menuManagement')}
            </h3>
            <p className="text-gray-300 mb-4">{t('manageYourCurrentMenu')}</p>

            <div className="flex flex-wrap gap-3 mb-6">
                <button onClick={handleAddMenuItemClick} className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-600 transition-colors flex items-center gap-1" aria-label={t('addItem')}>
                    <PlusCircleIcon className="w-4 h-4" /> {t('addItem')}
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
                    <thead>
                        <tr className="bg-gray-600 text-left text-gray-200 uppercase text-sm">
                            <th scope="col" className="py-3 px-4">{t('itemName')}</th>
                            <th scope="col" className="py-3 px-4">{t('price')}</th>
                            <th scope="col" className="py-3 px-4">{t('category')}</th>
                            <th scope="col" className="py-3 px-4 text-right">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-300 divide-y divide-gray-600">
                        {menuItems.map(item => (
                            <tr key={item.id} className="hover:bg-gray-600 transition-colors">
                                <td className="py-3 px-4 font-medium flex items-center gap-2">
                                  <img src={item.imageUrl} alt={item.name} className="w-8 h-8 object-cover rounded-full" />
                                  {item.name}
                                </td>
                                <td className="py-3 px-4">${item.price.toFixed(2)}</td>
                                <td className="py-3 px-4">{t(item.category.toLowerCase() as any)}</td>
                                <td className="py-3 px-4 text-right flex justify-end gap-2">
                                  <button
                                    onClick={() => handleEditMenuItemClick(item)}
                                    className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-purple-600 transition-colors flex items-center gap-1"
                                    aria-label={`${t('edit')} ${item.name}`}
                                  >
                                    <UtensilsIcon className="w-4 h-4" /> {t('edit')}
                                  </button>
                                  <button
                                    onClick={() => handleDeleteMenuItemClick(item.id, item.name)}
                                    className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-red-600 transition-colors flex items-center gap-1"
                                    aria-label={`${t('remove')} ${item.name}`}
                                  >
                                    <TrashIcon className="w-4 h-4" /> {t('remove')}
                                  </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>


        <button
          onClick={onBackToMenu}
          className="block w-full text-gray-400 hover:text-[#FACC15] mt-8 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-[#FACC15] rounded-full py-2"
          aria-label={t('backToMenu')}
        >
          &larr; {t('backToMenu')}
        </button>
      </div>

      {/* Menu Form Modal */}
      <MenuFormModal
        isOpen={showMenuModal}
        onClose={() => setShowMenuModal(false)}
        onSave={handleSaveMenuItem}
        initialItem={currentEditingItem}
      />
    </div>
  );
};

export default POSDashboard;