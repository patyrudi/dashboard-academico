import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Navbar } from './components/navbar/navbar';
import { Sidebar } from './components/sidebar/sidebar';
import { AccessCard } from './components/access-card/access-card';
import { FilterBar } from './components/filter-bar/filter-bar';
import { Icon } from './components/icon/icon';

@NgModule({
  declarations: [Navbar, Sidebar, AccessCard, FilterBar, Icon],
  imports: [CommonModule, FormsModule],
  exports: [Navbar, Sidebar, AccessCard, FilterBar, Icon],
})
export class SharedModule {}
