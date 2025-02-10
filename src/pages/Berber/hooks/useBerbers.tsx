import { useState } from 'react';
import { BerberInfo } from '../types/berber-types';

function useBerbers() {
  const [berbers, setBerbers] = useState<BerberInfo[]>([
    {
      id: crypto.randomUUID(),
      name: 'acıbadem gm berber',
      address: 'acıbadem gm binası -1. kat',
      haircutPrice: 270,
      beardTrimPrice: 150,
    },
  ]);

  const addBerber = (berber: BerberInfo) => {
    debugger;
    setBerbers([...berbers, berber]);
  };

  return { berbers, addBerber };
}

export default useBerbers;
