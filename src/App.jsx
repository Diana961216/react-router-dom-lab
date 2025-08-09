import './App.css'
import { useState } from 'react';
import { Route, Routes} from 'react-router';
import NavBar from './components/NavBar/Navbar';
import MailboxList from './components/MailboxList/MailboxList';
import MailboxForm from './components/MailboxForm/MailboxForm';
import MailboxDetails from './components/MailboxDetails/MailboxDetails';
import LetterForm from './components/LetterForm/LetterForm';

const App = () => {
  const [mailboxes, setMailboxes] = useState([]);
  const addMailbox = (newMailboxData) => {
    const _id = mailboxes.length + 1;
    setMailboxes([...mailboxes, { ...newMailboxData, _id }]);
  };

  const [letters, setLetters] = useState([]);
  const addLetter = (newLetterData) => {
    setLetters(prev => [...prev, newLetterData]);
  };

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<main><h1>Post Office</h1></main>} />
        <Route path='/mailboxes' element={<MailboxList mailboxes={mailboxes} />} />
        <Route path='/new-mailbox' element={<MailboxForm addMailbox={addMailbox} />} />
        <Route
          path='/new-letter'
          element={<LetterForm mailboxes={mailboxes} addLetter={addLetter} />}
        />
        <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes} letters={letters} />} />
        <Route path="*" element={<h2>Whoops, nothing here!</h2>} />
      </Routes>
    </>
  );
};

export default App;
