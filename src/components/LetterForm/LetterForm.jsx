import { useState } from 'react';
import { useNavigate } from 'react-router';

const initialState = {
  mailboxId: '',   
  recipient: '',
  message: '',
};

const LetterForm = ({ mailboxes, addLetter }) => {
  const [formData, setFormData] = useState(initialState);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mailboxId') {
      setFormData(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.mailboxId) return;
    addLetter(formData);
    navigate(`/mailboxes/${formData.mailboxId}`);
    setFormData(initialState);
  };
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="mailboxId">Send To (Box #):</label>
      <select
        id="mailboxId"
        name="mailboxId"
        value={formData.mailboxId}
        onChange={handleChange}
      >
        <option value="">-- Select a mailbox --</option>
        {mailboxes.map(box => (
          <option key={box._id} value={box._id}>
            {box._id} — {box.boxOwner} ({box.boxSize})
          </option>
        ))}
      </select>

      <label htmlFor="recipient">Recipient:</label>
      <input
        id="recipient"
        name="recipient"
        type="text"
        value={formData.recipient}
        onChange={handleChange}
        placeholder="Recipient name"
      />

      <label htmlFor="message">Message:</label>
      <textarea
        id="message"
        name="message"
        rows={5}
        value={formData.message}
        onChange={handleChange}
        placeholder="Write your message…"
      />

      <button type="submit" >
        Send Letter
      </button>
    </form>
  );
};

export default LetterForm;