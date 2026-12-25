const statusStyles = {
  pending: "badge-warning",

  approved: "badge-success",

  rejected: "badge-error",
};

const ApplicationStatusBadge = ({ status }) => {
  return (
    <span
      className={`badge badge-soft capitalize ${
        statusStyles[status] || "badge-neutral"
      }`}
    >
      {status}
    </span>
  );
};

export default ApplicationStatusBadge;
