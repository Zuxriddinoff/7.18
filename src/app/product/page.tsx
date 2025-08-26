import ProductView from '@/components/ProductView/ProductView';
import { memo } from 'react';

const User = () => {
  return (
    <section>
      <div className='container'>
        <ProductView/>
      </div>
    </section>
  );
};

export default memo(User);