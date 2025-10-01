import Button from "./components/Button";
import Input from "./components/Input";

import { Content, Container, Row, Column } from './styles'

const App = ({titulo}) => {

  return (
    <div className="App">
        <Container>
            <Content>
                <Input />
                <Row>
                    <Button label={7}/>
                    <Button label={8}/>
                    <Button label={9}/>
                    <Button label={'+'}/>
                </Row>
                <Row>
                    <Button label={4}/>
                    <Button label={5}/>
                    <Button label={6}/>
                    <Button label={'-'}/>
                </Row>
                <Row>
                    <Button label={1}/>
                    <Button label={2}/>
                    <Button label={3}/>
                    <Button label={'*'}/>
                </Row>
                <Row>
                    <Button label={0}/>
                    <Button label={'C'}/>
                    <Button label={'/'}/>
                </Row>

            </Content>
        </Container>

        {/*<header className="App-header">*/}
        {/*    <div className="calculator">*/}

        {/*        <header id="teste">*/}
        {/*            <h2>{titulo}</h2>*/}
        {/*        </header>*/}

        {/*        <section className="pad">*/}
        {/*            <input type="text" id="display"/>*/}

        {/*            <div className="painel">*/}
        {/*                <div className="buttons">*/}
        {/*                    <div className="btn">*/}
        {/*                        <Button value='7'/>*/}
        {/*                        <Button value='4'/>*/}
        {/*                        <Button value='1'/>*/}
        {/*                        <Button value='0'/>*/}
        {/*                    </div>*/}
        {/*                </div>*/}
        {/*                <div className="buttons">*/}
        {/*                    <div className="btn">*/}
        {/*                        <Button value='8'/>*/}
        {/*                        <Button value='5'/>*/}
        {/*                        <Button value='2'/>*/}
        {/*                        <Button value='.'/>*/}
        {/*                    </div>*/}
        {/*                </div>*/}
        {/*                <div className="buttons">*/}
        {/*                    <div className="btn">*/}
        {/*                        <Button value='9'/>*/}
        {/*                        <Button value='6'/>*/}
        {/*                        <Button value='3'/>*/}
        {/*                        <Button value='='/>*/}
        {/*                    </div>*/}
        {/*                </div>*/}
        {/*                <div className="buttons">*/}
        {/*                    <div className="btn">*/}
        {/*                        <Button value='+'/>*/}
        {/*                        <Button value='-'/>*/}
        {/*                        <Button value='*'/>*/}
        {/*                        <Button value='/'/>*/}
        {/*                    </div>*/}
        {/*                </div>*/}
        {/*                <div className="buttons delete">*/}
        {/*                    <div className="btn">*/}
        {/*                        <Button value='C'/>*/}
        {/*                    </div>*/}
        {/*                </div>*/}
        {/*            </div>*/}
        {/*        </section>*/}
        {/*    </div>*/}
        {/*</header>*/}
    </div>
  );
}
export default App;
