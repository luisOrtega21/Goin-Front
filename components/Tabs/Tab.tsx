import React, { Component } from 'react';
import PropTypes from 'prop-types';

class Tab extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
  }

  static propTypes = {
    activeTab: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
    nameClass: PropTypes.string.isRequired
  };
  
  onClick = () => {
    this.props.onClick(this.props.name);
  }
  
  render() {
    let className = 'nav-item';
    let nameClass = 'nav-link';

    if (this.props.activeTab === this.props.name) {
       nameClass += " active";
    }
  
    return (
      <li className={className} onClick={this.onClick}><span className={nameClass}>{this.props.name}</span></li>
    );
  }
}
  
export default Tab;