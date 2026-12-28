'use client';
import { useState } from 'react';

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState('Copy email');
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setStatus('Email copied'); }
    catch { setStatus('Select the address to copy it'); }
  };
  return <button type="button" onClick={copy}>{status}</button>;
}
