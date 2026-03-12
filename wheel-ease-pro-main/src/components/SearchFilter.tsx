import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Props {
  search: string;
  onSearch: (v: string) => void;
  brand: string;
  onBrand: (v: string) => void;
  fuel: string;
  onFuel: (v: string) => void;
  sort: string;
  onSort: (v: string) => void;
}

const SearchFilter = ({ search, onSearch, brand, onBrand, fuel, onFuel, sort, onSort }: Props) => (
  <div className="flex flex-wrap items-center gap-3">
    <div className="relative flex-1 min-w-[220px]">
      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Search cars..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        className="premium-input pl-10 h-11"
      />
    </div>
    <Select value={brand} onValueChange={onBrand}>
      <SelectTrigger className="w-[150px] h-11 rounded-xl"><SelectValue placeholder="Brand" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Brands</SelectItem>
        <SelectItem value="Tesla">Tesla</SelectItem>
        <SelectItem value="BMW">BMW</SelectItem>
        <SelectItem value="Toyota">Toyota</SelectItem>
        <SelectItem value="Hyundai">Hyundai</SelectItem>
        <SelectItem value="Mercedes">Mercedes</SelectItem>
        <SelectItem value="Mahindra">Mahindra</SelectItem>
        <SelectItem value="Audi">Audi</SelectItem>
        <SelectItem value="Kia">Kia</SelectItem>
      </SelectContent>
    </Select>
    <Select value={fuel} onValueChange={onFuel}>
      <SelectTrigger className="w-[150px] h-11 rounded-xl"><SelectValue placeholder="Fuel Type" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Fuel</SelectItem>
        <SelectItem value="Petrol">Petrol</SelectItem>
        <SelectItem value="Diesel">Diesel</SelectItem>
        <SelectItem value="Electric">Electric</SelectItem>
        <SelectItem value="Hybrid">Hybrid</SelectItem>
      </SelectContent>
    </Select>
    <Select value={sort} onValueChange={onSort}>
      <SelectTrigger className="w-[170px] h-11 rounded-xl"><SelectValue placeholder="Sort By" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="default">Default</SelectItem>
        <SelectItem value="price-asc">Price: Low → High</SelectItem>
        <SelectItem value="price-desc">Price: High → Low</SelectItem>
        <SelectItem value="rating">Top Rated</SelectItem>
      </SelectContent>
    </Select>
  </div>
);

export default SearchFilter;
