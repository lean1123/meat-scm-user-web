type Item = {
  to: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
};

type Section = {
  label?: string;
  items: Item[];
};

const sections: Section[] = [
  {
    items: [
      {
        to: "/",
        label: "Dashboard",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M3 10a1 1 0 011-1h4a1 1 0 011 1v10H3V10zm7-6h4a1 1 0 011 1v16h-6V5a1 1 0 011-1zm8 8h4a1 1 0 011 1v7h-6v-8a1 1 0 011-1z" />
          </svg>
        ),
      },
      {
        to: "/facilities",
        label: "Facilities",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M4 4h16v4H4V4zm0 6h10v10H4V10zm12 0h4v10h-4V10z" />
          </svg>
        ),
      },
      {
        to: "/user-registration",
        label: "User Registration",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm-9 9a9 9 0 0118 0H3z" />
          </svg>
        ),
      },
      {
        to: "/products",
        label: "Products",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M3 7h18v2H3V7zm2 4h14v9H5v-9zm3-8h8v2H8V3z" />
          </svg>
        ),
      },
      {
        to: "/replenishment-requests",
        label: "Yêu cầu nhập đơn",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M4 4h10l6 6v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm9 1H4v16h14V11h-5V5z" />
            <path d="M8 13h8v2H8v-2zm0 4h5v2H8v-2z" />
          </svg>
        ),
      },
    ],
  },
];
export default sections;
