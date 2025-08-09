import { useParams } from 'react-router';

const MailboxDetails = ({ mailboxes, letters }) => {
  const { mailboxId } = useParams(); 
  const numericId = Number(mailboxId);
  const singleMailbox = mailboxes.find(m => m._id === numericId);

  if (!singleMailbox) return <h2>Mailbox Not Found!</h2>;

  const selectedLetters = letters.filter(letter => letter.mailboxId === numericId);

  return (
    <>
      <h2>Mailbox {singleMailbox._id}</h2>
      <dl>
        <dt>Box Size:</dt>
        <dd>{singleMailbox.boxSize}</dd>
        <dt>Box Owner:</dt>
        <dd>{singleMailbox.boxOwner}</dd>
      </dl>
      <h3>Letters</h3>
      {selectedLetters.length === 0 ? (
        <p>No letters for this mailbox yet.</p>
      ) : (
        <ul>
          {selectedLetters.map((letter, idx) => (
            <li key={idx}>
              <strong>To:</strong> {letter.recipient}<br />
              <strong>Message:</strong> {letter.message}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};


export default MailboxDetails;
