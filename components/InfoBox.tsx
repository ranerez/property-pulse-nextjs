const InfoBox = ({
  title,
  description,
  link,
  linkText,
  backgroundColor,
  buttonColor,
}: {
  title: string;
  description: string;
  link: string;
  linkText: string;
  backgroundColor: string;
  buttonColor: string;
}) => {
  return (
    <div className={`p-6 rounded-lg shadow-md ${backgroundColor}`}>
      <h2 className='text-2xl font-bold'>{title}</h2>
      <p className='mt-2 mb-4'>{description}</p>
      <a
        href={link}
        className={`inline-block bg-${buttonColor} text-white rounded-lg px-4 py-2 hover:bg-${buttonColor}-700`}
      >
        {linkText}
      </a>
    </div>
  );
};

export default InfoBox;
