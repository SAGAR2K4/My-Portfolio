import ContactCard from "./ContactCard";
import { contactData } from "../../../data/contactData";

function ContactInfo() {
  return (
    <div className="space-y-6">
      {contactData.map((item) => (
        <ContactCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}

export default ContactInfo;