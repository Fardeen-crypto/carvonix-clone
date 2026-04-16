import React from 'react'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

const DropDown = ({ icon, children }) => {
    return (
        <Menu as="div" className="relative inline-block outline-0">
            <MenuButton className="outline-0">
                {icon}
            </MenuButton>

            <MenuItems
                transition
                className="absolute outline-0 right-0 top-4 z-10 mt-2 w-30 rounded-md bg-[#18191a] "
            >
                <div className="py-1 outline-0">
                    <MenuItem>
                        {children}
                    </MenuItem>
                </div>
            </MenuItems>
        </Menu>
    )
}

export default DropDown
