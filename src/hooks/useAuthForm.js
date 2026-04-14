import { useState } from 'react';

export default function useAuthForm(initialFields, validate) {
  const [fields,   setFields]   = useState(initialFields);
  const [errors,   setErrors]   = useState({});
  const [apiError, setApiError] = useState('');
  const [loading,  setLoading]  = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const submit = async (apiFn) => {
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return false;
    }
    setLoading(true);
    setApiError('');
    try {
      const res = await apiFn(fields);
      return res.data;
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.errors?.[0] ||
        'Something went wrong. Please try again.';
      setApiError(msg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { fields, errors, apiError, loading, onChange, submit };
}
