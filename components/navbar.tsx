"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PersonSearchOutlinedIcon from '@mui/icons-material/PersonSearchOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import ExposureOutlinedIcon from '@mui/icons-material/ExposureOutlined';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';

export default function Navbar() {

    const path = usePathname();

    const links = [
        { href: '/', icon: <HomeOutlinedIcon fontSize='large' /> },
        { href: '/aboutme', icon: <PersonSearchOutlinedIcon fontSize='large' /> },
        { href: '/eduexp', icon: <CollectionsBookmarkOutlinedIcon fontSize='large' /> },
        { href: '/spec', icon: <InsertChartOutlinedIcon fontSize='large' /> },
        { href: '/projects', icon: <WorkOutlineOutlinedIcon fontSize='large' /> },
        { href: '/skills', icon: <ExposureOutlinedIcon fontSize='large' /> },
        { href: '/contactme', icon: <ChatBubbleOutlineOutlinedIcon fontSize='large' /> },
    ];

    return (
        <div className="flex flex-col gap-8 rounded-4xl border-2 border-gray-400 px-2 py-10">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={`p-2 rounded hover:text-orange-500 active:text-orange-500
            ${path === link.href ? 'text-orange-500' : 'text-gray-500'}`}
                >
                    {link.icon}
                </Link>
            ))}
        </div>
    );
}