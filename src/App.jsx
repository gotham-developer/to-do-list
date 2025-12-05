import TodoApp from './components/TodoApp.jsx';

export default function App() {
  return (
    <div className='min-vh-100 w-100 bg-body-tertiary d-flex flex-column'>
      {/* MOBILE: fullscreen, DESKTOP: centered */}
      <div
        className='
          flex-grow-1
          d-flex 
          justify-content-center 
          align-items-start 
          p-2 p-md-4
        '>
        <div
          className='
            bg-white 
            shadow-sm 
            w-100 
            rounded-4
            p-3 p-sm-4
          '
          style={{ maxWidth: '660px' }}>
          <TodoApp />
        </div>
      </div>
    </div>
  );
}
