 
const errorHandler = (err, req, res, next) => {
  console.error(' Error:', err.message);

  
   
  if (err.status === 404) {
    return res.status(404).json({
      success: false,
      message: err.message || 'Resource not found',
    });
  }

   
  if (err.status === 409) {
    return res.status(409).json({
      success: false,
      message: err.message || 'Conflict detected',
      currentState: err.currentState || null,
    });
  }

 
  return res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

 
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

export default errorHandler;