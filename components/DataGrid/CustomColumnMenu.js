import { GridColumnMenuContainer, GridColumnMenu, SortGridMenuItems, GridFilterMenuItem } from '@mui/x-data-grid';
import React, { useState } from 'react';
import PropTypes from 'prop-types';

function CustomColumnMenu(props) {
    const { hideMenu, currentColumn, color, ...other } = props;
        return (
            <GridColumnMenuContainer 
                hideMenu={hideMenu}
                currentColumn={currentColumn}
                {...other}
            >
                 <SortGridMenuItems onClick={hideMenu} column={currentColumn} />
    
            </GridColumnMenuContainer>
        ); 
}

CustomColumnMenu.propTypes = {
    color: PropTypes.string.isRequired,
    currentColumn: PropTypes.object.isRequired,
    hideMenu: PropTypes.func.isRequired,
};

export { CustomColumnMenu };