import { Link } from 'react-router-dom';
import { ClipboardList, Phone } from 'lucide-react';
import { phoneHref } from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';

// Call and quote, pinned to the bottom edge below desktop. Keep it to two actions so it never becomes a second nav bar.
// Its height is reserved through --rail-height, which is zero where the rail is hidden.
export default function ActionRail() {
  return (
    <div className="action-rail">
      <div className="container-page grid grid-cols-2 gap-3 py-2">
        <a href={phoneHref} className="btn btn-md btn-action whitespace-nowrap">
          <Phone size={iconSize.text} aria-hidden="true" />
          Call
        </a>
        <Link
          to="/contact?topic=quote#request"
          className="btn btn-md btn-primary whitespace-nowrap"
        >
          <ClipboardList size={iconSize.text} aria-hidden="true" />
          Get a Quote
        </Link>
      </div>
    </div>
  );
}
