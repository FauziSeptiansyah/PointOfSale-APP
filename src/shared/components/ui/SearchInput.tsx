import React from 'react';
import { Search } from 'lucide-react-native';
import { Input } from './Input'; // Reusing our Input component

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchInput = ({ value, onChangeText, placeholder = "Cari sesuatu...", className }: SearchInputProps) => {
  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      leftIcon={Search}
      containerClassName={className}
      clearButtonMode="while-editing"
    />
  );
};