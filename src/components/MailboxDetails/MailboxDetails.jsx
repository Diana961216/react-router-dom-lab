import { useParams } from 'react-router';

const MailboxDetails = ({ mailboxes }) => {
  const { mailboxId } = useParams(); 
  const numericId = Number(mailboxId);
  const singleMailbox = mailboxes.find(m => m._id === numericId);

  if (!singleMailbox) return <h2>Mailbox Not Found!</h2>;

  return (
    <>
      <h2>Mailbox {singleMailbox._id}</h2>
      <dl>
        <dt>Box Size:</dt>
        <dd>{singleMailbox.boxSize}</dd>
        <dt>Box Owner:</dt>
        <dd>{singleMailbox.boxOwner}</dd>
      </dl>
    </>
  );
};

export default MailboxDetails;
