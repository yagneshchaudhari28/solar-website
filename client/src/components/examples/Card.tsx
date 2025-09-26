import Card from '../Card';
import { Leaf, DollarSign, Sun, Headphones } from 'lucide-react';

export default function CardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
      <Card hover>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Eco-Friendly</h3>
            <p className="text-muted-foreground">Clean renewable energy</p>
          </div>
        </div>
      </Card>
      
      <Card hover>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-chart-2/10 rounded-lg">
            <DollarSign className="w-6 h-6 text-chart-2" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Cost Saving</h3>
            <p className="text-muted-foreground">Reduce energy bills</p>
          </div>
        </div>
      </Card>
      
      <Card>
        <div className="text-center">
          <Sun className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-card-foreground mb-2">Renewable Energy</h3>
          <p className="text-muted-foreground">Harness the power of the sun for sustainable energy solutions.</p>
        </div>
      </Card>
      
      <Card>
        <div className="text-center">
          <Headphones className="w-12 h-12 text-chart-2 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-card-foreground mb-2">24/7 Support</h3>
          <p className="text-muted-foreground">Round-the-clock customer support for all your solar needs.</p>
        </div>
      </Card>
    </div>
  );
}