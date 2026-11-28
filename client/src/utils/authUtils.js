export const isTokenValid = (token) => {
  if (!token || typeof token !== 'string') return false;
  try {
    const payload = token.split('.')[1];
    if (!payload) return false;
    const decoded = JSON.parse(atob(payload));
    return Boolean(decoded.exp) && decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export const isUserLoggedIn = () => isTokenValid(localStorage.getItem('token'));

export const userLogout = (navigate) => {
  localStorage.removeItem('token');
  navigate('/login');
};

export const isSellerLoggedIn = () => isTokenValid(localStorage.getItem('sellerToken'));

export const sellerLogout = (navigate) => {
  localStorage.removeItem('sellerToken');
  navigate('/seller/login');
};

export const isAdminLoggedIn = () => isTokenValid(localStorage.getItem('adminToken'));

export const adminLogout = (navigate) => {
  localStorage.removeItem('adminToken');
  navigate('/admin/login');
};
