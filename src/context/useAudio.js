import { useContext } from 'react';
import { AudioContext } from './AudioContextDefinition';

export const useAudio = () => useContext(AudioContext);
