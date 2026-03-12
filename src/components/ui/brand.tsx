import { brand } from '@/lib/brand'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export interface BrandConfig {
    size?: number;
    useBrand?: boolean;
    href?: string;
}

const Brand = ({ size, useBrand = false, href }: BrandConfig) => {
    return (
        <div className="flex flex-1 justify-start md:flex-none md:justify-center">
            <Link
                href={brand.href}
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            >
                <Image
                    src={href ? href : brand.logo}
                    alt={`${brand.name} logo`}
                    width={size || 150}
                    height={size || 150}
                    className={`rounded-md object-contain`}
                    priority
                />
                {useBrand && brand.name}
            </Link>
        </div>
    )
}

export default Brand
