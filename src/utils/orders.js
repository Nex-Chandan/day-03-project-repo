/* Simple order storage for demo */
export const submitForm = (formData) => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const newOrder = { 
    id: Date.now(), 
    ...formData, 
    submittedAt: new Date().toISOString() 
  };
  orders.push(newOrder);
  localStorage.setItem('orders', JSON.stringify(orders));
};

