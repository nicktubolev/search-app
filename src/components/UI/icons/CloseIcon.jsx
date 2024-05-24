import close from './close-icon.png'

const CloseIcon = ({...props}) => {
  return (
    <span className='cursor-pointer'>
      <img {...props} className='w-4 h-4' src={close} alt="close icon" />
    </span>
  )
};

export default CloseIcon
