import { useState } from 'react';
import { useNavigate } from 'react-router';

const initialState = {
  boxSize: 'Small',
  boxOwner: 'John Doe',
};

const MailboxForm = ({ addMailbox }) => {
  const [formData, setFormData] = useState(initialState);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addMailbox(formData);      
    setFormData(initialState);
    navigate('/mailboxes');
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor='boxSize'>Box Size:</label> 
      <select
        id='boxSize'
        name='boxSize'
        value={formData.boxSize}
        onChange={handleChange}
      >
        <option value='Small'>Small</option>
        <option value='Medium'>Medium</option>
        <option value='Large'>Large</option>
      </select>

      <label htmlFor='boxOwner'>Box Owner:</label> 
      <input
        type='text'
        id='boxOwner'
        name='boxOwner'
        value={formData.boxOwner}
        onChange={handleChange}
      />

      <button type='submit'>Create Mailbox</button> 
    </form>
  );
};
export default MailboxForm;


