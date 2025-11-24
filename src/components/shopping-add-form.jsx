import React from 'react';

class ShoppingAddForm extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			title: 'Buy',
			number: '',
		};
	}

	onChange = e => {
		this.setState({
			[e.target.name]: e.target.value,
		});
	};

	onAdd = () => {
		const data = {
			title: this.state.title,
			number: this.state.number,
		};

		if (!data.title.length || !data.number.length) {
			alert('All fields should be completed');
		} else {
			this.props.onAdd(data);
		}
	};

	render() {
		const { number, title } = this.state;

		return (
			<div className='form'>
				<input
					type='text'
					className='title'
					placeholder='title...'
					name='title'
					onChange={this.onChange}
					value={title}
				/>
				<input
					type='number'
					className='number'
					placeholder='14'
					name='number'
					onChange={this.onChange}
					value={number}
				/>
				<button onClick={this.onAdd}>Add</button>
			</div>
		);
	}
}

export default ShoppingAddForm;
