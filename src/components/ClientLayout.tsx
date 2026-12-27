import React, { ReactNode } from 'react';

interface ClientLayoutProps {
    children: ReactNode;
}

// Leaves room for the fixed mobile header; desktop pages have their own top padding
const ClientLayout: React.FC<ClientLayoutProps> = ({ children }) => (
    <div className="pt-14 lg:pt-0">{children}</div>
);

export default ClientLayout;
