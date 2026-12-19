export const ProductCTA = () => (
  <div className='mt-2 grid grid-cols-2 gap-3'>
    <button
      type='button'
      className='h-12 rounded-xl bg-primary-900 text-sm font-semibold text-white transition-colors hover:bg-primary-700'
    >
      Buy Now
    </button>

    <button
      type='button'
      className='h-12 rounded-xl bg-primary-100 text-sm font-semibold text-primary-900 transition-colors hover:bg-primary-300'
    >
      Add to Cart
    </button>
  </div>
)